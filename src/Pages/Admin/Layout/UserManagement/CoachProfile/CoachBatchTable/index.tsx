import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
    Box,
    Stack,
    Table,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    Typography,
    IconButton,
    TableContainer,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DoNotDisturbAltIcon from "@mui/icons-material/DoNotDisturbAlt";

import {
    CoachBatchesTableInterface,
    CoachEditBatchDefaultValueInterface,
} from "./CoachBatchTable";
import CoachEditBatch from "../CoachEditBatch";
import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import UserRoles from "../../../../../../utils/UserRoles";
import { useGetBatchesForAdminQuery } from "../../../../../../Redux/Api/api";

import Loader from "../../../../../../Components/Loader";
import SideDrawer from "../../../../../../Components/Admin/SideDrawer";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";

function CoachBatchesTable({ batches }: CoachBatchesTableInterface) {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;

    const [showMoreOptions, setShowMoreOptions] = useState<string>("");
    const [open, setOpen] = useState<boolean>(false);
    const [batchId, setBatchId] = useState<string>("");

    const { currentData, isLoading, isFetching, isError } =
        useGetBatchesForAdminQuery(
            {
                url: `${UserRoles.ADMIN}/${Urls.BATCHES}/${batchId}`,
                headers: {
                    Authorization: `Bearer ${userAccessToken}`,
                },
            },
            { skip: !batchId }
        );

    const batchDetails = currentData?.data;

    useEffect(() => {
        if (!open) {
            setBatchId("");
        }
    }, [open]);

    const sport = allSports.find(
        (item: any) => item._id === batchDetails?.sport._id
    );

    const defaultValues: CoachEditBatchDefaultValueInterface = {
        batchId: batchDetails?._id,
        batchName: batchDetails?.batchName,
        gender: batchDetails?.gender,
        minAge: Number(batchDetails?.minAge),
        maxAge: Number(batchDetails?.maxAge),
        sportId: sport?.name,
        batchStrength: Number(batchDetails?.batchStrength),
        venue: batchDetails?.venue?.title,
        monthlyFee: Number(batchDetails?.monthlyFee),
        quaterlyFee: Number(batchDetails?.quaterlyFee),
        halfYearlyFee: Number(batchDetails?.halfYearlyFee),
        timeSlots: batchDetails?.timeSlots,
    };

    return (
        <>
            <TableContainer
                sx={{
                    width: "calc(100% + 3rem)",
                    margin: "1rem 0 0 -1.5rem",
                }}
            >
                <Typography
                    variant="h5"
                    sx={{
                        marginLeft: "1.5rem",
                        fontWeight: "var(--font500)",
                        textDecoration: "underline",
                        fontSize: "1.2rem",
                        marginBottom: "1rem",
                    }}
                >
                    Batches
                </Typography>

                {batches?.length ? (
                    <Table
                        sx={{
                            minWidth: 650,
                            tableLayout: "fixed",
                            "& >*": { textTransform: "capitalize" },
                            "& td, & th": { padding: "1rem 1.5rem" },
                        }}
                        aria-label="coach-batches-table"
                    >
                        <TableHead>
                            <TableRow>
                                <TableCell>Batch Name</TableCell>
                                <TableCell align="center">
                                    Batch Strength
                                </TableCell>
                                <TableCell align="center">
                                    Current Strength
                                </TableCell>
                                <TableCell align="center">Gender</TableCell>
                                <TableCell align="center">Venue</TableCell>
                                <TableCell sx={{ width: "12%" }}></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {batches?.map((item) => (
                                <TableRow
                                    key={item?._id}
                                    sx={{
                                        "& tr, td": { padding: 0 },
                                        "&:last-child td, &:last-child th": {
                                            border: 0,
                                        },
                                        "&:hover": {
                                            background: "rgba(0, 0, 0, 0.04)",
                                        },
                                    }}
                                    onMouseEnter={() =>
                                        setShowMoreOptions(item?._id)
                                    }
                                    onMouseLeave={() => setShowMoreOptions("")}
                                >
                                    <TableCell component="th" scope="row">
                                        {item?.batchName}
                                    </TableCell>
                                    <TableCell align="center">
                                        {item?.batchStrength || "0"}
                                    </TableCell>
                                    <TableCell align="center">
                                        {item?.currentStrength || "0"}
                                    </TableCell>
                                    <TableCell align="center">
                                        {item?.gender}
                                    </TableCell>
                                    <TableCell align="center">
                                        {item?.venue?.title || ""}
                                    </TableCell>
                                    <TableCell align="center">
                                        <Box
                                            sx={{
                                                visibility:
                                                    showMoreOptions ===
                                                    item?._id
                                                        ? "visible"
                                                        : "hidden",
                                            }}
                                        >
                                            <AdminTooltip title="Edit">
                                                <IconButton
                                                    sx={{ marginRight: "3px" }}
                                                    onClick={() => {
                                                        setOpen(true);
                                                        setBatchId(item._id);
                                                    }}
                                                >
                                                    <EditIcon />
                                                </IconButton>
                                            </AdminTooltip>
                                            <AdminTooltip title="De-activate">
                                                <IconButton>
                                                    <DoNotDisturbAltIcon />
                                                </IconButton>
                                            </AdminTooltip>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                ) : (
                    <p style={{ paddingLeft: "1.5rem" }}>
                        No batch created till now
                    </p>
                )}
            </TableContainer>

            <SideDrawer open={open} setOpen={setOpen} width={600}>
                <Stack
                    component="div"
                    sx={{ padding: "0 2rem 2rem", width: "100%" }}
                    spacing={1}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontSize: "20px",
                            fontWeight: "var(--font500)",
                            textDecoration: "underline",
                            marginBottom: "2rem",
                        }}
                    >
                        Edit Batch
                    </Typography>

                    {isError ? (
                        <Typography
                            sx={{ fontSize: "1.2rem", margin: "1.5rem" }}
                        >
                            Something went wrong !
                        </Typography>
                    ) : isLoading || isFetching ? (
                        <Loader />
                    ) : (
                        batchDetails && (
                            <CoachEditBatch defaultValues={defaultValues} />
                        )
                    )}
                </Stack>
            </SideDrawer>
        </>
    );
}

export default CoachBatchesTable;
