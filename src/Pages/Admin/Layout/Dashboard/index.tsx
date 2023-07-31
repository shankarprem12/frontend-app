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
import SportsIcon from "@mui/icons-material/Sports";
import RemoveIcon from "@mui/icons-material/Remove";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { setShowAdminModal } from "../../../../Redux/Slices/ModalSlice";
import { useGetDashboardDetailsQuery } from "../../../../Redux/Api/api";

import Urls from "../../../../utils/Urls";
import { DashboardSection } from "./style";
import Paths from "../../../../utils/Paths";
import { SelectorInterface } from "../../../..";
import { numberFormatter } from "../../../../global";
import DataTiles from "../../../../Components/Admin/DataTiles";
import AdminModal from "../../../../Components/Admin/AdminModal";

const dashboardFilterOption = ["30", "60", "90", "choose custom"];

function Dashboard() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const [endDate, setEndDate] = useState<string>("");
    const [startDate, setStartDate] = useState<string>("");
    const [errorMsg, setErrorMsg] = useState<string>("");

    const userAccessToken = selector.authSlice.userAccessToken;
    let start = "";
    let end = "";

    useLayoutEffect(() => {
        handleBeforeDays(30);
    }, []);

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
        start = dayjs(date).format("YYYY-MM-DD");
    };

    const handleEndDate = (date: any) => {
        end = dayjs(date).format("YYYY-MM-DD");
    };

    const handleSearchCustomDate = () => {
        const date1 = new Date(start);
        const date2 = new Date(end);

        if (start === "" || end === "") {
            setErrorMsg("please choose appropriate Date!");
            return;
        }

        const isDate1AfterDate2 = date1 > date2;

        if (isDate1AfterDate2) {
            setErrorMsg("Please Choose appropriate Date!");
        } else {
            setStartDate(start);
            setEndDate(end);
            closeAdminModal();
        }
    };

    const closeAdminModal = () => {
        dispatch(setShowAdminModal(false));
        setErrorMsg("");
    };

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
                                "&:focus": {
                                    background: "red",
                                    border: "2px solid red",
                                },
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
                    icon={<SportsBasketballIcon fontSize="large" />}
                    title1="Total number of Players"
                    totalValue={`${data?.data?.totalPlayerCount | 0}`}
                    title2={"Number of Active Players"}
                    activeValue={`${data?.data?.activePlayerCount | 0}`}
                    func={() => navigate(Paths.USER_MANAGEMENT)}
                />

                <DataTiles
                    loading={isFetching}
                    icon={<SportsIcon fontSize="large" />}
                    title1="Total number of Coaches"
                    totalValue={`${data?.data?.totalCoachCount | 0}`}
                    title2="Number of Active Coaches"
                    activeValue={`${data?.data?.totalPlayerCount | 0}`}
                    func={() =>
                        navigate(`${Paths.USER_MANAGEMENT}?page=1&role=coach`)
                    }
                />

                <DataTiles
                    loading={isFetching}
                    icon={<CurrencyRupeeIcon fontSize="large" />}
                    title1="Total Revenue generated"
                    totalValue={`₹ ${numberFormatter(
                        data?.data?.totalRevenue | 0
                    )}`}
                    func={() => navigate(Paths.TRANSACTIONS)}
                />
            </DashboardSection>

            <AdminModal setterFunc={setErrorMsg}>
                <Box position="relative">
                    <CloseIcon
                        sx={{
                            cursor: "pointer",
                            fontSize: "1.5rem",
                            position: "absolute",
                            right: "0",
                        }}
                        onClick={closeAdminModal}
                    />

                    <Typography
                        align="center"
                        variant="h5"
                        sx={{ padding: "1rem 0 2rem" }}
                    >
                        Select Date Range
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            "& *": { borderRadius: "12px !important" },
                        }}
                    >
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DesktopDatePicker
                                label="Select Start date"
                                format="DD/MM/YYYY"
                                value={start || null}
                                onChange={handleStartDate}
                            />

                            <RemoveIcon
                                sx={{
                                    transform: "translateY(13px)",
                                    color: "var(--color-dark-dull)",
                                }}
                            />

                            <DesktopDatePicker
                                label="Select End date"
                                format="DD/MM/YYYY"
                                value={end || null}
                                onChange={handleEndDate}
                            />
                        </LocalizationProvider>
                    </Box>

                    {errorMsg ? (
                        <span className="invalid_form_error">{errorMsg}</span>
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
                </Box>
            </AdminModal>
        </>
    );
}

export default Dashboard;
