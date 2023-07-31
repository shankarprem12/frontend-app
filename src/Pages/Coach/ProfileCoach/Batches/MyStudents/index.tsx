import { useState } from "react";
import { useSelector } from "react-redux";
import {
    Box,
    Paper,
    Table,
    Button,
    Avatar,
    TableRow,
    Skeleton,
    TableBody,
    TableCell,
    TableHead,
    TableContainer,
    ClickAwayListener,
} from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import { MyStudentsDiv, SortingDiv } from "./style";
import { useGetSubscribedPlayersQuery } from "../../../../../Redux/Api/api";

import Loader from "../../../../../Components/Loader";
import NothingToShow from "../../../../../Components/NothingToShow";

import reset_sort from "../../../../../Assets/reset_sort.svg";
import up_arrow_sort from "../../../../../Assets/up_arrow_sort.svg";
import small_default_dp from "../../../../../Assets/small_default_dp.svg";

function MyStudents() {
    const selector = useSelector((store: SelectorInterface) => store);

    const [showSortPlayerName, setShowSortPlayerName] =
        useState<boolean>(false);
    const [showSortPlanType, setShowSortPlanType] = useState<boolean>(false);
    const [showSortStatus, setShowSortStatus] = useState<boolean>(false);
    const [rotateImage, setRotateImage] = useState<boolean>(false);

    const [playerNameParam, setPlayerNameParam] = useState<string>("");
    const [planTypeParam, setPlanTypeParam] = useState<string>("");
    const [statusParam, setStatusParam] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);

    const userAccessToken = selector.authSlice.userAccessToken;

    const reqObject = {
        url: `${Urls.GET_SUBSCRIBED_PLAYERS}?${playerNameParam}${planTypeParam}${statusParam}&recordsPerPage=10&page=${currentPage}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };
    const { data, isLoading, isFetching, isError } =
        useGetSubscribedPlayersQuery(reqObject);

    const handlePlayerNameSort = (order: string) => {
        setPlayerNameParam(`sortColumn=playerName&sortOrder=${order}&`);
    };

    const handlePlanTypeSort = (plan: string) => {
        setPlanTypeParam(`planType=${plan}&`);
    };

    const handleStatusSort = (status: string) => {
        setStatusParam(`status=${status}&`);
    };

    const handleReset = () => {
        setRotateImage(true);
        setPlayerNameParam("");
        setPlanTypeParam("");
        setStatusParam("");
        setTimeout(() => {
            setRotateImage(false);
        }, 1000);
    };

    console.log("total", data?.data.totalPages);

    return (
        <>
            {isLoading ? (
                <Loader minHeight="40vh" />
            ) : data?.data.message === "No joined players" ? (
                <NothingToShow>
                    <h3>No player has enrolled any batch</h3>
                    <h4>Nothing to show</h4>
                </NothingToShow>
            ) : isError ? (
                <span id="nothing-to-show">
                    Something went wrong fetching data!
                </span>
            ) : (
                <MyStudentsDiv
                    showSortPlayerName={showSortPlayerName}
                    showSortPlanType={showSortPlanType}
                    showSortStatus={showSortStatus}
                    rotateImage={rotateImage}
                >
                    <button id="reset-sort" onClick={handleReset}>
                        Reset
                        <img src={reset_sort} alt="reset" />
                    </button>

                    <TableContainer
                        component={Paper}
                        elevation={screen.width < 465 ? 2 : 1}
                        sx={{ borderRadius: "12px" }}
                    >
                        <Table
                            sx={{
                                minWidth: 650,
                                minHeight: 200,
                            }}
                            aria-label="simple table"
                        >
                            <TableHead>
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
                                                        handlePlayerNameSort(
                                                            "asc"
                                                        );
                                                        setShowSortPlayerName(
                                                            false
                                                        );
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
                                                        handlePlayerNameSort(
                                                            "desc"
                                                        );
                                                        setShowSortPlayerName(
                                                            false
                                                        );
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
                                        Batch Name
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
                                                    }}
                                                >
                                                    Half Yearly
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell
                                        align="left"
                                        className="sort_button_th"
                                    >
                                        <button
                                            className="sort_status"
                                            onClick={() =>
                                                setShowSortStatus(
                                                    (prev) => !prev
                                                )
                                            }
                                        >
                                            Status
                                        </button>
                                        {showSortStatus && (
                                            <SortingComponent
                                                func={setShowSortStatus}
                                                imgWidth="10px"
                                                position="right"
                                            >
                                                <button
                                                    onClick={() => {
                                                        handleStatusSort(
                                                            "active"
                                                        );
                                                        setShowSortStatus(
                                                            false
                                                        );
                                                    }}
                                                >
                                                    <span id="active_span"></span>
                                                    Active
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleStatusSort(
                                                            "inactive"
                                                        );
                                                        setShowSortStatus(
                                                            false
                                                        );
                                                    }}
                                                >
                                                    <span id="inactive_span"></span>
                                                    In-Active
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleStatusSort(
                                                            "both"
                                                        );
                                                        setShowSortStatus(
                                                            false
                                                        );
                                                    }}
                                                >
                                                    <span id="both_span"></span>
                                                    Both
                                                </button>
                                            </SortingComponent>
                                        )}
                                    </TableCell>

                                    <TableCell align="left">
                                        Joining Date
                                    </TableCell>

                                    <TableCell align="left">
                                        Renew Date
                                    </TableCell>

                                    <TableCell align="left">Fees</TableCell>
                                </TableRow>
                            </TableHead>

                            {!data?.data?.players.length ? (
                                <TableBody>
                                    <TableRow>
                                        <TableCell>
                                            {" "}
                                            <span id="nothing-to-show">
                                                Nothing to show !
                                            </span>
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            ) : (
                                <TableBody>
                                    {data?.data?.players?.map(
                                        (item: any, index: number) => {
                                            const joiningDate =
                                                item?.joiningDate
                                                    .split("T")[0]
                                                    .split("-");
                                            const renewDate = item?.renewDate
                                                .split("T")[0]
                                                .split("-");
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
                                                                    variant="circular"
                                                                    width={35}
                                                                    height={40}
                                                                />
                                                            ) : (
                                                                <Avatar
                                                                    alt="player"
                                                                    src={
                                                                        item?.playerProfileUrl ||
                                                                        small_default_dp
                                                                    }
                                                                />
                                                            )}

                                                            {isFetching ? (
                                                                <Skeleton
                                                                    variant="rectangular"
                                                                    width={180}
                                                                    height={40}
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
                                                                height={40}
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
                                                                height={40}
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
                                                    <TableCell
                                                        className="payment-status"
                                                        align="left"
                                                    >
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={80}
                                                                height={40}
                                                            />
                                                        ) : (
                                                            <span
                                                                style={{
                                                                    background:
                                                                        item?.status.toLowerCase() ===
                                                                        "active"
                                                                            ? "var(--color-payment-paid)"
                                                                            : "var(--color-payment-unpaid)",
                                                                }}
                                                            >
                                                                {item?.status}
                                                            </span>
                                                        )}
                                                    </TableCell>
                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={100}
                                                                height={40}
                                                            />
                                                        ) : (
                                                            `${joiningDate[2]}-${joiningDate[1]}-${joiningDate[0]}`
                                                        )}
                                                    </TableCell>
                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={100}
                                                                height={40}
                                                            />
                                                        ) : (
                                                            `${renewDate[2]}-${renewDate[1]}-${renewDate[0]}`
                                                        )}
                                                    </TableCell>
                                                    <TableCell align="left">
                                                        {isFetching ? (
                                                            <Skeleton
                                                                variant="rectangular"
                                                                width={35}
                                                                height={40}
                                                            />
                                                        ) : (
                                                            `₹ ${item?.paidAmount}`
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        }
                                    )}
                                </TableBody>
                            )}
                        </Table>
                    </TableContainer>

                    <Box p={1} className="pagination">
                        <button
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage == 1}
                        >
                            First
                        </button>

                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage == 1}
                        >
                            <KeyboardArrowLeftIcon />
                        </button>

                        <span>
                            page {currentPage} of {data?.data.totalPages}
                        </span>

                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === data?.data.totalPages}
                        >
                            <KeyboardArrowRightIcon />
                        </button>

                        <button
                            onClick={() =>
                                setCurrentPage(data?.data.totalPages)
                            }
                            disabled={currentPage === data?.data.totalPages}
                        >
                            Last
                        </button>
                    </Box>
                </MyStudentsDiv>
            )}
        </>
    );
}

export default MyStudents;

function SortingComponent({ func, children, imgWidth, position }: any) {
    return (
        <ClickAwayListener onClickAway={() => func(false)} touchEvent={false}>
            <SortingDiv position={position} imgWidth={imgWidth}>
                {children}
            </SortingDiv>
        </ClickAwayListener>
    );
}
