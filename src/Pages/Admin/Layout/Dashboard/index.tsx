import { useNavigate } from "react-router";
import { useLayoutEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    Box,
    Stack,
    Button,
    Select,
    MenuItem,
    Typography,
    FormControl,
} from "@mui/material";
import dayjs from "dayjs";
import CloseIcon from "@mui/icons-material/Close";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import Urls from "../../../../utils/Urls";
import Paths from "../../../../utils/Paths";
import UserRoles from "../../../../utils/UserRoles";
import { setShowAdminModal } from "../../../../Redux/Slices/ModalSlice";
import { useGetDashboardDetailsQuery } from "../../../../Redux/Api/api";

import { DashboardSection } from "./style";
import { SelectorInterface } from "../../../..";
import { ContentObjInterface } from "./Dashboard";
import { formatNumberToRupees } from "../../../../global";
import DataTiles from "../../../../Components/Admin/DataTiles";
import AdminModal from "../../../../Components/Admin/AdminModal";
import revenueImage from "../../../../Assets/AdminDashboard/revenue.svg";
import totalCoachImage from "../../../../Assets/AdminDashboard/coach.svg";
import totalPlayersImage from "../../../../Assets/AdminDashboard/totalPlayers.svg";
import activePlayersCoachImage from "../../../../Assets/AdminDashboard/activePlayerCoach.svg";

const dashboardFilterOption = ["30", "60", "90", "choose custom"];

let isDate1AfterDate2 = false;

function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const [endDate, setEndDate] = useState<Date | string>("");
    const [startDate, setStartDate] = useState<Date | string>("");
    const [errorMsg, setErrorMsg] = useState<string>("");
    const [customStartDate, setCustomStartDate] = useState<string>("");
    const [customEndDate, setCustomEndDate] = useState<string>("");

    const userAccessToken = selector.authSlice.userAccessToken;

    useLayoutEffect(() => {
        handleBeforeDays(30);
    }, []);

    const checkingStartDate = new Date(customStartDate);
    const checkingEndDate = new Date(customEndDate);

    useLayoutEffect(() => {
        isDate1AfterDate2 = checkingStartDate > checkingEndDate;

        if (isDate1AfterDate2) {
            setErrorMsg("Please choose appropriate date");
        } else {
            setErrorMsg("");
        }
    }, [customStartDate, customEndDate]);

    const reqObject = {
        url: `${Urls.ADMIN_URL}/${Urls.ADMIN_DASHBOARD}?startDate=${startDate}&endDate=${endDate}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };

    const { data, isFetching } = useGetDashboardDetailsQuery(reqObject, {
        skip: !startDate && !endDate,
    });

    const handleChangeOption = (val: string) => {
        switch (val) {
            case "30":
                return handleBeforeDays(30);
            case "60":
                return handleBeforeDays(60);
            case "90":
                return handleBeforeDays(90);
            case "choose custom":
                return dispatch(setShowAdminModal(true));
        }
    };

    const handleBeforeDays = (value: any) => {
        const today = new Date();
        setEndDate(handleBeforeFormatDays(today));

        today.setDate(today.getDate() - value);
        setStartDate(handleBeforeFormatDays(today));
    };

    const handleBeforeFormatDays = (today: any) => {
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const handleStartDate = (date: any) => {
        setCustomStartDate(dayjs(date).format("YYYY-MM-DD"));
    };

    const handleEndDate = (date: any) => {
        setCustomEndDate(dayjs(date).format("YYYY-MM-DD"));
    };

    const handleSearchCustomDate = () => {
        if (!customEndDate && customStartDate) {
            setErrorMsg("Please choose end date");
            return;
        }
        if (!customStartDate && customEndDate) {
            setErrorMsg("Please choose start date");
            return;
        }
        if (!customStartDate || !customEndDate) {
            setErrorMsg("Please select a date range");
            return;
        }
        if (isDate1AfterDate2) {
            return;
        }
        setStartDate(checkingStartDate);
        setEndDate(checkingEndDate);
        closeAdminModal();
    };

    const closeAdminModal = () => {
        dispatch(setShowAdminModal(false));
        setErrorMsg("");

        setCustomStartDate("");
        setCustomEndDate("");
    };

    const playerTileContent: readonly ContentObjInterface[] = [
        {
            title: "Total Players",
            value: String(data?.data?.totalPlayerCount | 0),
        },
    ];

    const activePlayerTileContent: readonly ContentObjInterface[] = [
        {
            title: "New Players",
            value: String(data?.data?.newPlayerRegistrationCount | 0),
        },
    ];

    const coachTileContent: readonly ContentObjInterface[] = [
        {
            title: "Total Coaches",
            value: String(data?.data?.totalCoachCount | 0),
        },
    ];

    const activeCoachTileContent: readonly ContentObjInterface[] = [
        {
            title: "New Coaches",
            value: String(data?.data?.newCoachRegistrationCount | 0),
        },
    ];

    const revenueTileContent: readonly ContentObjInterface[] = [
        {
            title: "Total Revenue Generated",
            // value: numberFormatter(data?.data?.totalRevenue | 0),
            value: formatNumberToRupees(data?.data?.totalRevenue),
        },
    ];

    return (
        <>
            <DashboardSection>
                <div>
                    <FormControl
                        sx={{
                            m: 1,
                            width: "10rem",
                            textTransform: "capitalize",
                            backgroundColor: "white",
                            borderRadius: "12px",
                        }}
                    >
                        <Select
                            defaultValue="30"
                            sx={{
                                height: "3rem",
                                borderRadius: "12px",
                            }}
                        >
                            {dashboardFilterOption.map((name) => (
                                <MenuItem
                                    key={name}
                                    value={name}
                                    onClick={() => handleChangeOption(name)}
                                    sx={{
                                        fontFamily:
                                            "var(--admin-font) !important",
                                        textTransform: "capitalize",
                                    }}
                                >
                                    {name === "choose custom"
                                        ? name
                                        : `last ${name} Days`}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </div>

                <DataTiles
                    loading={isFetching}
                    icon={<img src={totalPlayersImage} />}
                    contentArray={playerTileContent}
                    func={() => navigate(Paths.USER_MANAGEMENT)}
                />

                <DataTiles
                    loading={isFetching}
                    icon={<img src={totalCoachImage} />}
                    contentArray={coachTileContent}
                    func={() =>
                        navigate(
                            `${Paths.USER_MANAGEMENT}?page=1&role=${UserRoles.COACH}`
                        )
                    }
                />

                <div className="transaction">
                    <DataTiles
                        loading={isFetching}
                        contentArray={revenueTileContent}
                        icon={<img src={revenueImage} />}
                        func={() => navigate(Paths.TRANSACTIONS)}
                    />
                </div>

                <DataTiles
                    loading={isFetching}
                    icon={<img src={activePlayersCoachImage} />}
                    contentArray={activePlayerTileContent}
                    func={() => navigate(Paths.USER_MANAGEMENT)}
                />

                <DataTiles
                    loading={isFetching}
                    icon={<img src={activePlayersCoachImage} />}
                    contentArray={activeCoachTileContent}
                    func={() =>
                        navigate(
                            `${Paths.USER_MANAGEMENT}?page=1&role=${UserRoles.COACH}`
                        )
                    }
                />
            </DashboardSection>

            <AdminModal setterFunc={setErrorMsg}>
                <>
                    <CloseIcon
                        sx={{
                            cursor: "pointer",
                            fontSize: "1.5rem",
                            position: "absolute",
                            right: 5,
                            top: 5,
                        }}
                        onClick={closeAdminModal}
                    />

                    <Typography
                        align="center"
                        sx={{
                            marginBottom: "2rem",
                            fontSize: "1.5rem",
                            fontWeight: "var(--font500)",
                        }}
                    >
                        Select Date Range
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            gap: "1rem",
                            alignItems: "center",

                            "& *": { borderRadius: "12px !important" },
                        }}
                    >
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DesktopDatePicker
                                label="Start date"
                                format="DD/MM/YYYY"
                                value={customStartDate || null}
                                onChange={handleStartDate}
                                disableFuture
                            />
                            -
                            <DesktopDatePicker
                                label="End date"
                                format="DD/MM/YYYY"
                                value={customEndDate || null}
                                onChange={handleEndDate}
                                disableFuture
                            />
                        </LocalizationProvider>
                    </Box>

                    {errorMsg ? (
                        <p
                            style={{ width: "95%", marginTop: "5px" }}
                            className="invalid_form_error"
                        >
                            * {errorMsg}
                        </p>
                    ) : null}

                    <Stack
                        direction="row"
                        width="100%"
                        gap="1rem"
                        sx={{
                            justifyContent: "flex-end",
                            margin: "2rem 0 0.5rem",
                        }}
                    >
                        <Button
                            onClick={closeAdminModal}
                            variant="outlined"
                            color="inherit"
                            sx={{ borderRadius: "10px" }}
                        >
                            Cancel
                        </Button>

                        <Button
                            onClick={handleSearchCustomDate}
                            sx={{ borderRadius: "10px", width: "100px" }}
                            variant="contained"
                            disableElevation
                        >
                            Search
                        </Button>
                    </Stack>
                </>
            </AdminModal>
        </>
    );
}

export default Dashboard;
