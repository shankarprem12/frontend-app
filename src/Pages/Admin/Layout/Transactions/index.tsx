import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import {
    Box,
    Paper,
    Stack,
    Table,
    Button,
    Divider,
    TableRow,
    Skeleton,
    TableBody,
    TableCell,
    TableHead,
    Typography,
    IconButton,
    TableContainer,
} from "@mui/material";
import LastPageIcon from "@mui/icons-material/LastPage";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import Urls from "../../../../utils/Urls";
import { AllTransactionsDiv } from "./style";
import { SelectorInterface } from "../../../..";
import { scrollToTop } from "../../../../global";
import Loader from "../../../../Components/Loader";
import up_arrow_sort from "../../../../Assets/up_arrow_sort.svg";
import { useGetAdminTransactionsQuery } from "../../../../Redux/Api/api";
import { SortingComponent } from "../../../../Components/MyStudentsTable";

const recordsPerPage = 10;

function Transactions() {
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;

    // STATES TO HIDE-SHOW THE SORTING OPTIONS (DROPDOWNS)
    const [showSortPlayerName, setShowSortPlayerName] =
        useState<boolean>(false);
    const [showSortCoachName, setShowSortCoachName] = useState<boolean>(false);
    const [showSortBatchName, setShowSortBatchName] = useState<boolean>(false);
    const [showSortPlanType, setShowSortPlanType] = useState<boolean>(false);
    const [showSortPaymentDate, setShowSortPaymentDate] =
        useState<boolean>(false);

    const [rotateImage, setRotateImage] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<number>(1);

    // STATES TO SET QUERY-PARAMS IN API ENDPOINTS
    const [sortParam, setSortParam] = useState<string>("");
    const [planTypeParam, setPlanTypeParam] = useState<string>("");

    const { data, isLoading, isError, isFetching } =
        useGetAdminTransactionsQuery({
            url: `${Urls.ADMIN_URL}/${Urls.ADMIN_TRANSACTIONS}?page=${currentPage}&recordsPerPage=${recordsPerPage}&${planTypeParam}&${sortParam}`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
        });

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleSorting = (columnName: string, order: string) => {
        setSortParam(`sortColumn=${columnName}&sortOrder=${order}`);
    };

    const handlePlanTypeSort = (plan: string) => {
        setPlanTypeParam(`planType=${plan}`);
    };

    const handleReset = () => {
        setRotateImage(true);
        setSortParam("");
        setPlanTypeParam("");

        setTimeout(() => {
            setRotateImage(false);
        }, 1000);
    };

    return (
        <>
            {isLoading ? (
                <Loader minHeight="80vh" />
            ) : isError ? (
                <span id="nothing-to-show">
                    Something went wrong fetching data!
                </span>
            ) : (
                <AllTransactionsDiv
                    rotateImage={rotateImage}
                    showSortPlanType={showSortPlanType}
                    showSortCoachName={showSortCoachName}
                    showSortBatchName={showSortBatchName}
                    showSortPlayerName={showSortPlayerName}
                    showSortPaymentDate={showSortPaymentDate}
                >
                    <Stack
                        flexDirection="row"
                        alignItems="center"
                        justifyContent="space-between"
                        marginBottom="1rem"
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: "1.6rem",
                                fontWeight: "var(--font500)",
                                textDecoration: "underline",
                            }}
                        >
                            All Transactions
                        </Typography>
                        <Button
                            color="inherit"
                            variant="outlined"
                            disableElevation
                            onClick={handleReset}
                            disabled={sortParam || planTypeParam ? false : true}
                            sx={{ borderRadius: "12px" }}
                        >
                            Reset Filters
                        </Button>
                    </Stack>

                    <TableContainer
                        component={Paper}
                        sx={{ borderRadius: "12px" }}
                    >
                        <Table
                            sx={{
                                minWidth: 650,
                                minHeight: 200,
                                tableLayout: "fixed",
                            }}
                            aria-label="simple-table"
                        >
                            <TableHead sx={{ th: { padding: "1rem 0.5rem" } }}>
                                <TableRow>
                                    <TableCell
                                        align="left"
                                        className="sort_button_th"
                                    >
                                        <button
                                            className="sort_player_name"
                                            onClick={() => {
                                                setShowSortPlayerName(
                                                    (prev) => !prev
                                                );
                                            }}
                                        >
                                            Player Name
                                        </button>

                                        {showSortPlayerName && (
                                            <SortingComponent
                                                func={setShowSortPlayerName}
                                                imgWidth="10px"
                                                position="left"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "playerName",
                                                            "asc"
                                                        );
                                                        setShowSortPlayerName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort ascending"
                                                    />
                                                    Sort By Name - Ascending
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "playerName",
                                                            "desc"
                                                        );
                                                        setShowSortPlayerName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort descending"
                                                    />
                                                    Sort By Name - Descending
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell
                                        align="left"
                                        className="sort_button_th"
                                    >
                                        <button
                                            className="sort_coach_name"
                                            onClick={() => {
                                                setShowSortCoachName(
                                                    (prev) => !prev
                                                );
                                            }}
                                        >
                                            Coach Name
                                        </button>

                                        {showSortCoachName && (
                                            <SortingComponent
                                                func={setShowSortCoachName}
                                                imgWidth="10px"
                                                position="left"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "coachName",
                                                            "asc"
                                                        );
                                                        setShowSortCoachName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort ascending"
                                                    />
                                                    Sort By Name - Ascending
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "coachName",
                                                            "desc"
                                                        );
                                                        setShowSortCoachName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort descending"
                                                    />
                                                    Sort By Name - Descending
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell
                                        align="left"
                                        className="sort_button_th"
                                    >
                                        <button
                                            className="sort_batch_name"
                                            onClick={() => {
                                                setShowSortBatchName(
                                                    (prev) => !prev
                                                );
                                            }}
                                        >
                                            Batch Name
                                        </button>

                                        {showSortBatchName && (
                                            <SortingComponent
                                                func={setShowSortBatchName}
                                                imgWidth="10px"
                                                position="left"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "batchName",
                                                            "asc"
                                                        );
                                                        setShowSortBatchName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort ascending"
                                                    />
                                                    Sort By Name - Ascending
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "batchName",
                                                            "desc"
                                                        );
                                                        setShowSortBatchName(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort descending"
                                                    />
                                                    Sort By Name - Descending
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell
                                        align="left"
                                        className="sort_button_th"
                                    >
                                        <button
                                            className="sort_plan_type"
                                            onClick={() =>
                                                setShowSortPlanType(
                                                    (prev) => !prev
                                                )
                                            }
                                            style={{ minWidth: "max-content" }}
                                        >
                                            Plan Type
                                        </button>
                                        {showSortPlanType && (
                                            <SortingComponent
                                                func={setShowSortPlanType}
                                                imgWidth="10px"
                                                position="left"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handlePlanTypeSort(
                                                            "monthly"
                                                        );
                                                        setShowSortPlanType(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    Monthly
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handlePlanTypeSort(
                                                            "quaterly"
                                                        );
                                                        setShowSortPlanType(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    Quarterly
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handlePlanTypeSort(
                                                            "halfYearly"
                                                        );
                                                        setShowSortPlanType(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    Half Yearly
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handlePlanTypeSort(
                                                            "all"
                                                        );
                                                        setShowSortPlanType(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    All
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell className="sort_button_th">
                                        <button
                                            className="sort_payment_date"
                                            onClick={() =>
                                                setShowSortPaymentDate(
                                                    (prev) => !prev
                                                )
                                            }
                                        >
                                            Payment Date
                                        </button>
                                        {showSortPaymentDate && (
                                            <SortingComponent
                                                func={setShowSortPaymentDate}
                                                imgWidth="10px"
                                                position="left"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "paymentDate",
                                                            "asc"
                                                        );
                                                        setShowSortPaymentDate(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort ascending"
                                                    />
                                                    Sort By Name - Ascending
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleSorting(
                                                            "paymentDate",
                                                            "desc"
                                                        );
                                                        setShowSortPaymentDate(
                                                            false
                                                        );
                                                        setCurrentPage(1);
                                                    }}
                                                >
                                                    <img
                                                        src={up_arrow_sort}
                                                        alt="sort descending"
                                                    />
                                                    Sort By Name - Descending
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell align="left">
                                        Transactions ID
                                    </TableCell>

                                    <TableCell align="center">Amount</TableCell>
                                </TableRow>
                            </TableHead>

                            {!data?.data?.transactions?.length ? (
                                <TableBody>
                                    <TableRow>
                                        <TableCell>
                                            {" "}
                                            <span id="nothing-to-show">
                                                Nothing to show
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            ) : (
                                <TableBody>
                                    {data?.data?.transactions?.map(
                                        (item: any, index: number) => {
                                            return (
                                                <TableRow
                                                    key={index}
                                                    sx={{
                                                        "&:last-child td, &:last-child th":
                                                            { border: 0 },
                                                    }}
                                                >
                                                    <TableCell align="left">
                                                        <span>
                                                            {isFetching ? (
                                                                <Skeleton
                                                                    variant="rectangular"
                                                                    width={120}
                                                                    height={30}
                                                                />
                                                            ) : (
                                                                <span
                                                                    style={{
                                                                        textTransform:
                                                                            "capitalize",
                                                                    }}
                                                                    id="player-name"
                                                                >
                                                                    {
                                                                        item?.playerName
                                                                    }
                                                                </span>
                                                            )}
                                                            {!isFetching &&
                                                            item?.isNewMember ? (
                                                                <span id="is-new-member"></span>
                                                            ) : null}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={100}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            <span
                                                                style={{
                                                                    textTransform:
                                                                        "capitalize",
                                                                }}
                                                            >
                                                                {
                                                                    item?.coachName
                                                                }
                                                            </span>
                                                        )}
                                                    </TableCell>

                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={100}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            <span
                                                                style={{
                                                                    textTransform:
                                                                        "capitalize",
                                                                }}
                                                            >
                                                                {
                                                                    item?.batchName
                                                                }
                                                            </span>
                                                        )}
                                                    </TableCell>

                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={100}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            <span
                                                                style={{
                                                                    textTransform:
                                                                        "capitalize",
                                                                }}
                                                            >
                                                                {item?.planType}{" "}
                                                                plan
                                                            </span>
                                                        )}
                                                    </TableCell>

                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={80}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            <span>
                                                                {dayjs(
                                                                    item?.paymentDate
                                                                ).format(
                                                                    "DD-MM-YYYY"
                                                                )}
                                                            </span>
                                                        )}
                                                    </TableCell>

                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={50}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            `${
                                                                item?.transactionId ||
                                                                "null"
                                                            }`
                                                        )}
                                                    </TableCell>

                                                    <TableCell align="center">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={50}
                                                                height={30}
                                                            />
                                                        ) : (
                                                            `₹ ${item?.amount}`
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        }
                                    )}
                                </TableBody>
                            )}
                        </Table>

                        <Divider />

                        {data?.data?.transactions?.length ? (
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
                                    {currentPage} of {data?.data?.totalPages}
                                    &nbsp; pages
                                </Typography>

                                <IconButton
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(1)}
                                >
                                    <FirstPageIcon />
                                </IconButton>
                                <IconButton
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage((prev) => prev - 1)
                                    }
                                >
                                    <ChevronLeftIcon />
                                </IconButton>

                                <IconButton
                                    disabled={
                                        currentPage == data?.data?.totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage((prev) => prev + 1)
                                    }
                                >
                                    <ChevronRightIcon />
                                </IconButton>
                                <IconButton
                                    disabled={
                                        currentPage == data?.data?.totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage(data?.data?.totalPages)
                                    }
                                >
                                    <LastPageIcon />
                                </IconButton>
                            </Box>
                        ) : null}
                    </TableContainer>
                </AllTransactionsDiv>
            )}
        </>
    );
}

export default Transactions;
