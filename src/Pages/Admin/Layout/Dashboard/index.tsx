import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    Box,
    Button,
    Typography,
    MenuItem,
    FormControl,
    Select,
} from "@mui/material";
import dayjs from "dayjs";
import CloseIcon from "@mui/icons-material/Close";
import SportsIcon from "@mui/icons-material/Sports";
import { DesktopDatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { useGetDashboardDetailsQuery } from "../../../../Redux/Api/api";
import { setShowAdminModal } from "../../../../Redux/Slices/ModalSlice";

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

    useEffect(() => {
        handleBeforeDays(30);
    }, []);

    const reqObject = {
        url: `${Urls.ADMIN_URL}/dashboard?startDate=${startDate}&endDate=${endDate}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };

    const { data } = useGetDashboardDetailsQuery(reqObject, {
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
            console.log("failed to search");
            setErrorMsg("Please Choose appropriate Date!");
        } else {
            setStartDate(start);
            setEndDate(end);
            dispatch(setShowAdminModal(false));
            start = "";
            end = "";
        }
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
                                    border:"2px solid red"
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
                    icon={<SportsBasketballIcon fontSize="large" />}
                    title="Total number of Players"
                    value={`${data?.data?.totalPlayerCount | 0}`}
                    func={() => navigate(Paths.USER_MANAGEMENT)}
                />

                <DataTiles
                    icon={<SportsIcon fontSize="large" />}
                    title="Total number of Coaches"
                    value={`${data?.data?.totalCoachCount | 0}`}
                    func={() =>
                        navigate(`${Paths.USER_MANAGEMENT}?page=1&role=coach`)
                    }
                />

                <DataTiles
                    icon={<CurrencyRupeeIcon fontSize="large" />}
                    title="Total Revenue generated"
                    value={`₹ ${numberFormatter(data?.data?.totalRevenue | 0)}`}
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
                        onClick={() => dispatch(setShowAdminModal(false))}
                    />

                    <Typography
                        align="center"
                        variant="h5"
                        sx={{ padding: "1rem 0 2rem" }}
                    >
                        Select Date Range
                    </Typography>

                    <Box sx={{ display: "flex" }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DesktopDatePicker
                                label="Select Start date"
                                value={dayjs(start)}
                                onChange={handleStartDate}
                                sx={{
                                    paddingRight: "1rem",
                                    "& div": {
                                        borderRadius: "12px",
                                    },
                                }}
                            />

                            <DesktopDatePicker
                                label="Select End date"
                                value={dayjs(end)}
                                onChange={handleEndDate}
                                sx={{
                                    "& div": {
                                        borderRadius: "12px",
                                    },
                                }}
                            />
                        </LocalizationProvider>
                    </Box>

                    {errorMsg ? (
                        <span className="invalid_form_error">{errorMsg}</span>
                    ) : null}

                    <Typography align="center" sx={{ padding: "1rem 0" }}>
                        <Button onClick={handleSearchCustomDate}>Search</Button>
                        <Button
                            onClick={() => dispatch(setShowAdminModal(false))}
                        >
                            Cancel
                        </Button>
                    </Typography>
                </Box>
            </AdminModal>
        </>
    );
}

export default Dashboard;
