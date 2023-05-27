import { useState } from "react";
import { ClickAwayListener } from "@mui/material";

import { MyStudentsDiv, SortingDiv } from "./style";
import renew_sort from "../../../../../Assets/renew_sort.svg";
import up_arrow_sort from "../../../../../Assets/up_arrow_sort.svg";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";

function MyStudents() {
    const [showSort, setShowSort] = useState<boolean>(false);
    const [showSortJoinDate, setShowSortJoinDate] = useState<boolean>(false);

    return (
        <>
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
                                    onClick={() => setShowSort((prev) => !prev)}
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
                        {Array.from(Array(10).keys()).map((item: number) => (
                            <tr key={item}>
                                <td>
                                    <img src={studentTableDp} alt="player" />
                                    Sarthak
                                </td>
                                <td>Batch - 1</td>
                                <td className="payment-status">
                                    <span>Paid</span>
                                </td>
                                <td>Monthly Plan</td>
                                <td>20-05-23</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </MyStudentsDiv>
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
