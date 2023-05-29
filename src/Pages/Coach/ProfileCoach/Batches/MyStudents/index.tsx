import { useState } from "react";
import { useSelector } from "react-redux";
import { ClickAwayListener } from "@mui/material";

import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import { MyStudentsDiv, SortingDiv } from "./style";
import { useGetSubscribedPlayersQuery } from "../../../../../Redux/Api/api";

import Loader from "../../../../../Components/Loader";
import renew_sort from "../../../../../Assets/renew_sort.svg";
import up_arrow_sort from "../../../../../Assets/up_arrow_sort.svg";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";

function MyStudents() {
    const selector = useSelector((store: SelectorInterface) => store);

    const [showSort, setShowSort] = useState<boolean>(false);
    const [showSortJoinDate, setShowSortJoinDate] = useState<boolean>(false);
    const userAccessToken = selector.authSlice.userAccessToken;

    const reqObject = {
        url: Urls.GET_SUBSCRIBED_PLAYERS,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
        body: {},
    };
    const { data, isLoading, isFetching } =
        useGetSubscribedPlayersQuery(reqObject);

    return (
        <>
            {isLoading ? (
                <Loader minHeight="40vh" />
            ) : data?.data.length ? (
                <MyStudentsDiv
                    showSort={showSort}
                    showSortJoinDate={showSortJoinDate}
                >
                    <table>
                        <thead>
                            <tr>
                                <th className="sort_button_th">
                                    <button
                                        className="sort_player_name"
                                        onClick={() =>
                                            setShowSort((prev) => !prev)
                                        }
                                    >
                                        Player Name
                                    </button>
                                    {showSort && (
                                        <SortingComponent
                                            func={setShowSort}
                                            imgWidth="10px"
                                            position="left"
                                        >
                                            <button>
                                                <img
                                                    src={up_arrow_sort}
                                                    alt="sort ascending"
                                                />
                                                Sort By Name - Ascending
                                            </button>
                                            <button>
                                                <img
                                                    src={up_arrow_sort}
                                                    alt="sort ascending"
                                                />
                                                Sort By Name - Descending
                                            </button>
                                        </SortingComponent>
                                    )}
                                </th>
                                <th>Batch Name</th>
                                <th>Status</th>
                                <th>Plan Type</th>
                                <th className="sort_button_th">
                                    <button
                                        className="sort_player_join_date"
                                        onClick={() =>
                                            setShowSortJoinDate((prev) => !prev)
                                        }
                                    >
                                        Joining Date
                                    </button>
                                    {showSortJoinDate && (
                                        <SortingComponent
                                            func={setShowSortJoinDate}
                                            imgWidth="1rem"
                                            position="right"
                                        >
                                            <button>
                                                <img
                                                    src={renew_sort}
                                                    alt="sort ascending"
                                                />
                                                Renew Date
                                            </button>
                                        </SortingComponent>
                                    )}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.data.map((item: any, index: number) => {
                                const joiningDate = item?.joiningDate
                                    .split("T")[0]
                                    .split("-");

                                return (
                                    <tr key={index}>
                                        <td>
                                            <span>
                                                <img
                                                    src={studentTableDp}
                                                    alt="player"
                                                />
                                                <span>{item?.playerName}</span>
                                            </span>
                                        </td>
                                        <td>{item?.batchName}</td>
                                        <td className="payment-status">
                                            <span>{item?.status}</span>
                                        </td>
                                        <td>{item?.planType}</td>
                                        <td>{`${joiningDate[2]}-${joiningDate[1]}-${joiningDate[0]}`}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    {isFetching && <Loader minHeight="40vh" />}
                </MyStudentsDiv>
            ) : (
                <p>Nothing to show !</p>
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
