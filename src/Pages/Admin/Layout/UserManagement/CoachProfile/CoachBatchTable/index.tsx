import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import dayjs, { Dayjs } from "dayjs";
import { CSVLink } from "react-csv";
import { Data } from "react-csv/components/CommonPropTypes";
import {
    Tab,
    Box,
    Tabs,
    Stack,
    Table,
    Button,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    Typography,
    IconButton,
    TableContainer,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import IosShareIcon from "@mui/icons-material/IosShare";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DoNotDisturbAltIcon from "@mui/icons-material/DoNotDisturbAlt";

import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import {
    CoachBatchesTableInterface,
    CoachEditBatchDefaultValueInterface,
} from "./CoachBatchTable";
import CoachEditBatch from "../CoachEditBatch";
import Urls from "../../../../../../utils/Urls";
import { SelectorInterface } from "../../../../../..";
import UserRoles from "../../../../../../utils/UserRoles";
import {
    useGetUserCsvDataMutation,
    useDeactivateBatchMutation,
    useGetBatchesForAdminQuery,
    useGetPlayersOfBatchesQuery,
} from "../../../../../../Redux/Api/api";
import { openSnackbarFunction } from "../../../../../../global";
import { transferStyle } from "../../PlayerProfile/PlayerSessionTable/style";
import { setShowAdminModal } from "../../../../../../Redux/Slices/ModalSlice";
import { coachBatchesCsvHeaders } from "../../../../../../utils/CsvFileHeaders";

import Loader from "../../../../../../Components/Loader";
import AdminModal from "../../../../../../Components/Admin/AdminModal";
import SideDrawer from "../../../../../../Components/Admin/SideDrawer";
import AdminTooltip from "../../../../../../Components/Admin/AdminTooltip";
import MyStudentsTable from "../../../../../../Components/MyStudentsTable";
import AdminAutocomplete from "../../../../../../Components/Admin/AdminAutocomplete";

const emptyDefaultValues = {
    batchId: "",
    batchName: "",
    gender: "",
    minAge: "",
    maxAge: "",
    sportId: "",
    batchStrength: "",
    venue: "",
    monthlyFee: "",
    quaterlyFee: "",
    halfYearlyFee: "",
    timeSlots: "",
};

const recordsPerPage = 10;

function CoachBatchesTable({ batches }: CoachBatchesTableInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;
    const allSports = selector.getUserDetailsSlice.allSports;
    const coachId = selector.adminSlice.userProfileDetails?._id;

    const csvButtonRef = useRef<any>(null);
    const [showMoreOptions, setShowMoreOptions] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [batchId, setBatchId] = useState<string>("");
    const [batchName, setBatchName] = useState<string>("");
    const [tabValue, setTabValue] = useState<string>("Batches");
    const [batchIdForDeactivate, setBatchIdForDeactivate] =
        useState<string>("");
    const [dateValue, setDateValue] = useState<Dayjs | null>(null);
    const [shouldCreateNewBatch, setShouldCreateNewBatch] =
        useState<boolean>(false);
    const [coachBatchesCsvData, setCoachBatchesCsvData] = useState<Data[]>([]);

    const transferDate = dayjs(dateValue).format("YYYY-MM-DD");

    const [deactivateBatch] = useDeactivateBatchMutation();

    const [getUserCsvData, { isLoading: isCsvDataLoading }] =
        useGetUserCsvDataMutation();

    const { currentData, isLoading, isFetching, isError } =
        useGetBatchesForAdminQuery(
            {
                url: `${UserRoles.ADMIN}/${Urls.BATCHES}/${batchId}`,
                headers: {
                    Authorization: `Bearer ${userAccessToken}`,
                },
            },
            { skip: !batchId, refetchOnMountOrArgChange: true }
        );

    const batchDetails = currentData?.data;
    const transferToBatchList =
        selector.adminSlice?.userProfileDetails?.batches?.filter(
            (item: any) => item?._id !== batchId
        );

    useEffect(() => {
        if (!open) {
            setBatchId("");
        }
    }, [open]);

    useEffect(() => {
        if (coachBatchesCsvData.length) {
            csvButtonRef.current.link.click();
        }
    }, [coachBatchesCsvData]);

    const sport = allSports.find(
        (item: any) => item._id === batchDetails?.sport._id
    );

    const defaultValues: CoachEditBatchDefaultValueInterface = {
        batchId: batchDetails?._id,
        batchName: batchDetails?.batchName,
        gender: batchDetails?.gender,
        minAge: Number(batchDetails?.minAge),
        maxAge: Number(batchDetails?.maxAge),
        sportName: sport?.name,
        batchStrength: Number(batchDetails?.batchStrength),
        venue: batchDetails?.venue?.title,
        monthlyFee: Number(batchDetails?.monthlyFee),
        quaterlyFee: Number(batchDetails?.quaterlyFee),
        halfYearlyFee: Number(batchDetails?.halfYearlyFee),
        timeSlots: batchDetails?.timeSlots || [],
    };

    const handleDeactivateBatch = async () => {
        setLoading(true);
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.BATCHES}/deactivate`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: {
                fromBatch: batchId,
                toBatch: batchIdForDeactivate,
                transferDate,
            },
        };

        try {
            const response = await deactivateBatch(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    "Batch deactivated successfully",
                    "success"
                );
            }
            setLoading(false);
            closeAdminModal();
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                String(error?.message || error?.data?.message),
                "error"
            );
            setLoading(false);
            closeAdminModal();
        }
    };

    const handleExportCsv = async () => {
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.ADMIN_CSV_REPORT}?reportType=getCoachBatches&coachId=${coachId}`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
        };

        try {
            const response: any = await getUserCsvData(reqObject).unwrap();
            if (response?.success) {
                const newData = response?.data.map(
                    ({ timeSlots, venue, ...rest }: any) => {
                        const ts: string[] = [];

                        for (const key in timeSlots) {
                            const element = timeSlots[key];
                            ts.push(`${key.toUpperCase()}: ${element}`);
                        }

                        return {
                            ...rest,
                            timeSlots: ts,
                            venue: venue?.location?.formattedAddress,
                        };
                    }
                );
                setCoachBatchesCsvData(newData);
                openSnackbarFunction(
                    dispatch,
                    "CSV downloaded successfully",
                    "success"
                );
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
        }
    };

    const closeAdminModal = () => {
        dispatch(setShowAdminModal(false));
        setBatchId("");
    };

    const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
        setTabValue(newValue);
    };

    return (
        <>
            <TableContainer
                sx={{
                    width: "calc(100% + 3rem)",
                    margin: "1rem 0 0 -1.5rem",
                    position: "relative",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    padding="1rem 1.5rem"
                    gap="0.5rem"
                    justifyContent="space-between"
                >
                    <Box>
                        <Tabs
                            value={tabValue}
                            onChange={handleChange}
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "baseline",
                            }}
                        >
                            <Tab
                                value="Batches"
                                label="Batches"
                                sx={{ fontSize: "1.3rem" }}
                            />

                            <Tab
                                value="Players"
                                label="Players"
                                sx={{ fontSize: "1.3rem" }}
                            />
                        </Tabs>
                    </Box>

                    <Stack direction="row" alignItems="center" gap="1rem">
                        {tabValue === "Batches" && batches?.length ? (
                            <>
                                <CSVLink
                                    data={coachBatchesCsvData}
                                    headers={coachBatchesCsvHeaders}
                                    filename="SportZentric-coach-batches.csv"
                                    ref={csvButtonRef}
                                />
                                <AdminTooltip title="Export batches as csv">
                                    <IconButton
                                        disabled={isCsvDataLoading}
                                        onClick={handleExportCsv}
                                    >
                                        <IosShareIcon />
                                    </IconButton>
                                </AdminTooltip>
                            </>
                        ) : null}
                        {tabValue === "Batches" && (
                            <Button
                                color="inherit"
                                variant="outlined"
                                startIcon={<AddIcon />}
                                sx={{
                                    textTransform: "capitalize",
                                    borderRadius: "12px",
                                    gap: "5px",

                                    "& > span": { marginRight: 0 },
                                }}
                                onClick={() => {
                                    setOpen(true);
                                    setShouldCreateNewBatch(true);
                                }}
                            >
                                Create Batch
                            </Button>
                        )}
                    </Stack>
                </Stack>

                {tabValue === "Batches" ? (
                    <>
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
                                        <TableCell align="center">
                                            Gender
                                        </TableCell>
                                        <TableCell align="center">
                                            Venue
                                        </TableCell>
                                        <TableCell
                                            sx={{ width: "12%" }}
                                        ></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {batches?.map((item) => {
                                        const isBatchInactive =
                                            item?.status === "inactive";

                                        return (
                                            <TableRow
                                                key={item?._id}
                                                sx={{
                                                    "& tr, td": { padding: 0 },
                                                    "&:last-child td, &:last-child th":
                                                        {
                                                            border: 0,
                                                        },
                                                    "&:hover": {
                                                        background:
                                                            "rgba(0, 0, 0, 0.04)",
                                                    },

                                                    "& th, td": {
                                                        textDecoration:
                                                            isBatchInactive
                                                                ? "line-through"
                                                                : "none",
                                                        backgroundColor:
                                                            isBatchInactive
                                                                ? "var(--admin-inactive-color)"
                                                                : "",
                                                    },
                                                }}
                                                onMouseEnter={() =>
                                                    setShowMoreOptions(
                                                        item?._id
                                                    )
                                                }
                                                onMouseLeave={() =>
                                                    setShowMoreOptions("")
                                                }
                                            >
                                                <TableCell
                                                    component="th"
                                                    scope="row"
                                                >
                                                    {item?.batchName}
                                                </TableCell>
                                                <TableCell align="center">
                                                    {item?.batchStrength || "0"}
                                                </TableCell>
                                                <TableCell align="center">
                                                    {item?.currentStrength ||
                                                        "0"}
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
                                                                sx={{
                                                                    marginRight:
                                                                        "3px",
                                                                }}
                                                                onClick={() => {
                                                                    setOpen(
                                                                        true
                                                                    );
                                                                    setShouldCreateNewBatch(
                                                                        false
                                                                    );
                                                                    setBatchId(
                                                                        item._id
                                                                    );
                                                                }}
                                                            >
                                                                <EditIcon />
                                                            </IconButton>
                                                        </AdminTooltip>

                                                        {!isBatchInactive && (
                                                            <AdminTooltip title="De-activate">
                                                                <IconButton
                                                                    onClick={() => {
                                                                        dispatch(
                                                                            setShowAdminModal(
                                                                                true
                                                                            )
                                                                        );
                                                                        setBatchId(
                                                                            item._id
                                                                        );
                                                                        setBatchName(
                                                                            item.batchName
                                                                        );
                                                                    }}
                                                                >
                                                                    <DoNotDisturbAltIcon />
                                                                </IconButton>
                                                            </AdminTooltip>
                                                        )}
                                                    </Box>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        ) : (
                            <p style={{ paddingLeft: "1.5rem" }}>
                                No batch created till now
                            </p>
                        )}
                    </>
                ) : (
                    <PlayersOfCoaches />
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
                            fontSize: "1.5rem",
                            fontWeight: "var(--font500)",
                            marginBottom: "2rem",
                        }}
                    >
                        {shouldCreateNewBatch ? "Create Batch" : "Edit Batch"}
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
                            <CoachEditBatch
                                open={open}
                                setOpen={setOpen}
                                makeFieldDisabled={true}
                                defaultValues={defaultValues}
                            />
                        )
                    )}

                    {shouldCreateNewBatch && (
                        <CoachEditBatch
                            open={open}
                            setOpen={setOpen}
                            makeFieldDisabled={false}
                            defaultValues={emptyDefaultValues}
                            shouldCreateNewBatch={shouldCreateNewBatch}
                        />
                    )}
                </Stack>
            </SideDrawer>

            <AdminModal setterFunc={setBatchId}>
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
                        Deactivate Batch
                    </Typography>

                    <Box sx={{ ...transferStyle, marginBottom: "-1rem" }}>
                        <Typography sx={{ width: "40%" }}>
                            Transfer From
                        </Typography>
                        <Typography
                            sx={{ width: "40%", textTransform: "capitalize" }}
                        >
                            {batchName}
                        </Typography>
                    </Box>

                    <Box sx={{ ...transferStyle, marginBottom: "-1rem" }}>
                        <Typography sx={{ width: "40%" }}>
                            Transfer to
                        </Typography>
                        <AdminAutocomplete
                            setBatchId={setBatchIdForDeactivate}
                            transferToBatchList={transferToBatchList}
                        />
                    </Box>

                    <Box
                        sx={{
                            ...transferStyle,
                            "& *": { borderRadius: "12px !important" },
                        }}
                    >
                        <Typography sx={{ width: "30%" }}>
                            Deactivate Date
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
                            onClick={closeAdminModal}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            disableElevation
                            disabled={
                                !batchIdForDeactivate ||
                                !dateValue ||
                                isLoading ||
                                loading
                            }
                            sx={{ borderRadius: "10px", width: "100px" }}
                            onClick={handleDeactivateBatch}
                        >
                            {isLoading || loading ? "Loading..." : "Deactivate"}
                        </Button>
                    </Stack>
                </Box>
            </AdminModal>
        </>
    );
}

export default CoachBatchesTable;

const PlayersOfCoaches = () => {
    const selector = useSelector((store: SelectorInterface) => store);
    const coachId = selector.adminSlice.userProfileDetails?._id;
    const userAccessToken = selector.authSlice.userAccessToken;

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [statusParam, setStatusParam] = useState<string>("");
    const [planTypeParam, setPlanTypeParam] = useState<string>("");
    const [playerNameParam, setPlayerNameParam] = useState<string>("");

    // FUNCTION TO FETCH ALL PLAYERS OF A COACH
    const reqObject = {
        url: `${Urls.ADMIN_URL}/${Urls.GET_SUBSCRIBED_PLAYERS}?${playerNameParam}${planTypeParam}${statusParam}&recordsPerPage=${recordsPerPage}&page=${currentPage}&coachId=${coachId}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };
    const playerResponse = useGetPlayersOfBatchesQuery(reqObject);

    return (
        <MyStudentsTable
            isAdminPanel={true}
            data={playerResponse?.data}
            isLoading={playerResponse?.isLoading}
            isFetching={playerResponse?.isFetching}
            isError={playerResponse?.isError}
            setPlayerNameParam={setPlayerNameParam}
            setPlanTypeParam={setPlanTypeParam}
            setStatusParam={setStatusParam}
        >
            <Box
                sx={{
                    padding: "10px",
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                }}
            >
                <Typography
                    sx={{
                        fontSize: "0.85rem",
                        marginRight: "1rem",
                    }}
                >
                    {currentPage} of {playerResponse?.data?.data?.totalPages}
                    &nbsp; pages
                </Typography>
                <IconButton
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                >
                    <ChevronLeftIcon />
                </IconButton>
                <IconButton
                    disabled={
                        currentPage == playerResponse?.data?.data?.totalPages
                    }
                    onClick={() => setCurrentPage(currentPage + 1)}
                >
                    <ChevronRightIcon />
                </IconButton>
            </Box>
        </MyStudentsTable>
    );
};
