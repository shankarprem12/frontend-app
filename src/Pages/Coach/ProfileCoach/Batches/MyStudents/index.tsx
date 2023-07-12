import { useState } from "react";
import { useSelector } from "react-redux";
import { ClickAwayListener } from "@mui/material";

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

    const userAccessToken = selector.authSlice.userAccessToken;

    const reqObject = {
        url: `${Urls.GET_SUBSCRIBED_PLAYERS}?${playerNameParam}${planTypeParam}${statusParam}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };
    const { data, isLoading, isFetching } =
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

    return (
        <>
            {isLoading ? (
                <Loader minHeight="40vh" />
            ) : data?.data.message === "No joined players" ? (
                <NothingToShow>
                    <h3>No player has enrolled any batch</h3>
                    <h4>Nothing to show</h4>
                </NothingToShow>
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
                    <table>
                        <thead>
                            <tr>
                                <th className="sort_button_th">
                                    <button
                                        className="sort_player_name"
                                        onClick={() =>
                                            setShowSortPlayerName(
                                                (prev) => !prev
                                            )
                                        }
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
                                                    handlePlayerNameSort("asc");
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
                                </th>

                                <th id="th-batch-name">Batch Name</th>

                                <th className="sort_button_th">
                                    <button
                                        className="sort_plan_type"
                                        onClick={() =>
                                            setShowSortPlanType((prev) => !prev)
                                        }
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
                                                    setShowSortPlanType(false);
                                                }}
                                            >
                                                Monthly
                                            </button>
                                            <button
                                                onClick={() => {
                                                    handlePlanTypeSort(
                                                        "quaterly"
                                                    );
                                                    setShowSortPlanType(false);
                                                }}
                                            >
                                                Quarterly
                                            </button>
                                            <button
                                                onClick={() => {
                                                    handlePlanTypeSort(
                                                        "halfYearly"
                                                    );
                                                    setShowSortPlanType(false);
                                                }}
                                            >
                                                Half Yearly
                                            </button>
                                        </SortingComponent>
                                    )}
                                </th>

                                <th className="sort_button_th">
                                    <button
                                        className="sort_status"
                                        onClick={() =>
                                            setShowSortStatus((prev) => !prev)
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
                                                    handleStatusSort("active");
                                                    setShowSortStatus(false);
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
                                                    setShowSortStatus(false);
                                                }}
                                            >
                                                <span id="inactive_span"></span>
                                                In-Active
                                            </button>
                                            <button
                                                onClick={() => {
                                                    handleStatusSort("both");
                                                    setShowSortStatus(false);
                                                }}
                                            >
                                                <span id="both_span"></span>
                                                Both
                                            </button>
                                        </SortingComponent>
                                    )}
                                </th>

                                <th>Joining Date</th>
                                <th>Renew Date</th>
                                <th>Fees</th>
                            </tr>
                        </thead>

                        {isFetching ? (
                            <Loader minHeight="40vh" width="80vw" />
                        ) : !data?.data.length ? (
                            <span id="nothing-to-show">Nothing to show !</span>
                        ) : (
                            <tbody>
                                {data?.data?.map((item: any, index: number) => {
                                    const joiningDate = item?.joiningDate
                                        .split("T")[0]
                                        .split("-");
                                    const renewDate = item?.renewDate
                                        .split("T")[0]
                                        .split("-");

                                    return (
                                        <tr key={index}>
                                            <td>
                                                <span>
                                                    <img
                                                        src={
                                                            item?.playerProfileUrl ||
                                                            small_default_dp
                                                        }
                                                        alt="player"
                                                    />
                                                    <span id="player-name">
                                                        {item?.playerName}
                                                    </span>
                                                    {item?.isNewMember && (
                                                        <span id="is-new-member"></span>
                                                    )}
                                                </span>
                                            </td>
                                            <td>
                                                <span>{item?.batchName}</span>
                                            </td>
                                            <td>
                                                <span>
                                                    {item?.planType} Plan
                                                </span>
                                            </td>
                                            <td className="payment-status">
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
                                            </td>
                                            <td>{`${joiningDate[2]}-${joiningDate[1]}-${joiningDate[0]}`}</td>
                                            <td>{`${renewDate[2]}-${renewDate[1]}-${renewDate[0]}`}</td>
                                            <td>₹ {item?.paidAmount}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        )}
                    </table>
                </MyStudentsDiv>
            )}
        </>
    );
}

export default MyStudents;

export function SortingComponent({ func, children, imgWidth, position }: any) {
    return (
        <ClickAwayListener onClickAway={() => func(false)}>
            <SortingDiv position={position} imgWidth={imgWidth}>
                {children}
            </SortingDiv>
        </ClickAwayListener>
    );
}
