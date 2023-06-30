import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import dayjs, { Dayjs } from "dayjs";
import {
    Box,
    Chip,
    Stack,
    Table,
    Button,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    IconButton,
    Typography,
    TableContainer,
} from "@mui/material";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { transferStyle } from "./style";
import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import { openSnackbarFunction } from "../../../../../../global";
import { PlayerSessionTableInterface } from "./PlayerSessionTable";
import { useTransferPlayerMutation } from "../../../../../../Redux/Api/api";
import { setShowAdminModal } from "../../../../../../Redux/Slices/ModalSlice";

import AdminModal from "../../../../../../Components/Admin/AdminModal";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";
import AdminAutocomplete from "../../../../../../Components/Admin/AdminAutocomplete";

function PlayerSessionTable({ sessions }: PlayerSessionTableInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [transferPlayer, { isLoading }] = useTransferPlayerMutation();

    const [coachId, setCoachId] = useState<string>("");
    const [batchId, setBatchId] = useState<string>("");
    const [sessionId, setSessionhId] = useState<string>("");
    const [dateValue, setDateValue] = useState<Dayjs | null>(null);
    const [showMoreOptions, setShowMoreOptions] = useState<string>("");

    const userAccessToken = selector.authSlice.userAccessToken;
    const showAdminModal = selector.modalSlice.showAdminModal;
    const transferDate = dayjs(dateValue).format("YYYY-MM-DD");

    useEffect(() => {
        if (!showAdminModal) setDateValue(null);
    }, [showAdminModal]);

    const handleTransferModalOpen = (
        idOfCoach: string,
        idOfSession: string
    ) => {
        dispatch(setShowAdminModal(true));
        setCoachId(idOfCoach);
        setSessionhId(idOfSession);
    };

    const handleCloseModal = () => dispatch(setShowAdminModal(false));

    const handleTransferPlayer = async () => {
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.ADMIN_PLAYERS}/transfer`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: {
                toBatch: batchId,
                sessionId: sessionId,
                transferDate,
            },
        };

        try {
            const response = await transferPlayer(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Player transfered successfully",
                    "success"
                );
            }
            handleCloseModal();
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.data?.message),
                "error"
            );
        }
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
                    Joined Sessions
                </Typography>

                {sessions?.length ? (
                    <Table
                        sx={{
                            minWidth: 650,
                            tableLayout: "fixed",
                            "& >*": { textTransform: "capitalize" },
                            "& td, & th": { padding: "1rem 1.5rem" },
                        }}
                        aria-label="player-session-table"
                    >
                        <TableHead>
                            <TableRow>
                                <TableCell>Batch Name</TableCell>
                                <TableCell align="center">Coach</TableCell>
                                <TableCell align="center">Sport</TableCell>
                                <TableCell align="center">Status</TableCell>
                                <TableCell sx={{ width: "10%" }}></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {sessions?.map((item) => {
                                return (
                                    <TableRow
                                        key={item._id}
                                        sx={{
                                            "&:last-child td, &:last-child th":
                                                {
                                                    border: 0,
                                                },
                                            "& tr, td": { padding: 0 },
                                            "&:hover": {
                                                background:
                                                    "rgba(0, 0, 0, 0.04)",
                                            },
                                        }}
                                        onMouseEnter={() =>
                                            setShowMoreOptions(item?._id)
                                        }
                                        onMouseLeave={() =>
                                            setShowMoreOptions("")
                                        }
                                    >
                                        <TableCell component="th" scope="row">
                                            {item.batchName}
                                        </TableCell>
                                        <TableCell align="center">
                                            {item.coach.fullName}
                                        </TableCell>
                                        <TableCell align="center">
                                            {item.sport.name}
                                        </TableCell>
                                        <TableCell align="center">
                                            <Chip
                                                label={item.status}
                                                size="small"
                                                color={
                                                    item.status === "active"
                                                        ? "success"
                                                        : "error"
                                                }
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <AdminTooltip title="Transfer">
                                                <Box
                                                    sx={{
                                                        visibility:
                                                            showMoreOptions ===
                                                            item?._id
                                                                ? "visible"
                                                                : "hidden",
                                                    }}
                                                    onClick={() =>
                                                        handleTransferModalOpen(
                                                            item?.coach._id,
                                                            item?._id
                                                        )
                                                    }
                                                >
                                                    <IconButton>
                                                        <ExitToAppIcon />
                                                    </IconButton>
                                                </Box>
                                            </AdminTooltip>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                ) : (
                    <p style={{ paddingLeft: "1.5rem" }}>
                        No batch joined till now
                    </p>
                )}
            </TableContainer>

            <AdminModal>
                <Box
                    component="form"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                        gap: "2rem",
                    }}
                >
                    <Typography
                        variant="h5"
                        textAlign="left"
                        sx={{
                            width: "100%",
                            fontWeight: "var(--font500)",
                            textDecoration: "underline",
                        }}
                    >
                        Transfer Player
                    </Typography>

                    <Box sx={{ ...transferStyle, marginBottom: "-1rem" }}>
                        <Typography sx={{ width: "40%" }}>
                            Transfer to
                        </Typography>
                        <AdminAutocomplete
                            coachId={coachId}
                            setBatchName={setBatchId}
                        />
                    </Box>

                    <Box
                        sx={{
                            ...transferStyle,
                            "& *": { borderRadius: "12px !important" },
                        }}
                    >
                        <Typography sx={{ width: "30%" }}>
                            Transfer Date
                        </Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker"]}>
                                <DatePicker
                                    sx={{
                                        "& input": {
                                            padding: "9px 0 9px 10px",
                                        },
                                    }}
                                    value={dateValue}
                                    onChange={(value) => setDateValue(value)}
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    </Box>

                    <Stack
                        direction="row"
                        width="100%"
                        gap="1rem"
                        sx={{ justifyContent: "flex-end" }}
                    >
                        <Button
                            variant="outlined"
                            color="inherit"
                            sx={{ borderRadius: "10px" }}
                            onClick={handleCloseModal}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            disableElevation
                            disabled={!batchId || !dateValue || isLoading}
                            sx={{ borderRadius: "10px", width: "100px" }}
                            onClick={handleTransferPlayer}
                        >
                            {isLoading ? "Loading..." : "Transfer"}
                        </Button>
                    </Stack>
                </Box>
            </AdminModal>
        </>
    );
}

export default PlayerSessionTable;
