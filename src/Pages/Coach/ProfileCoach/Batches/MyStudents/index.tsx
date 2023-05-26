import { useState } from "react";
import { ClickAwayListener } from "@mui/material";

import { MyStudentsDiv, SortingDiv } from "./style";
import up_arrow_sort from "../../../../../Assets/up_arrow_sort.svg";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";

function MyStudents() {
    const [showSort, setShowSort] = useState<boolean>(false);

    return (
        <>
            <MyStudentsDiv>
                <table>
                    <thead>
                        <tr>
                            <th className="sort_button_th">
                                <button
                                    onClick={() => setShowSort((prev) => !prev)}
                                    style={{
                                        background: showSort
                                            ? "var(--color-button-hover)"
                                            : "",
                                        color: showSort ? "black" : "",
                                    }}
                                >
                                    Player Name
                                </button>
                                {showSort && (
                                    <SortingComponent
                                        setShowSort={setShowSort}
                                    />
                                )}
                            </th>
                            <th>Batch Name</th>
                            <th>Joining Date</th>
                            <th>Plan Type</th>
                            <th className="sort_button_th">
                                <button>Status</button>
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
                                <td>20-05-23</td>
                                <td>Monthly Plan</td>
                                <td className="payment-status">
                                    <span>Paid</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </MyStudentsDiv>
        </>
    );
}

export default MyStudents;

export function SortingComponent({ setShowSort }: any) {
    return (
        <ClickAwayListener onClickAway={() => setShowSort(false)}>
            <SortingDiv>
                <button>
                    <img src={up_arrow_sort} alt="sort ascending" />
                    Sort By Name - Ascending
                </button>
                <button>
                    <img src={up_arrow_sort} alt="sort ascending" />
                    Sort By Name - Descending
                </button>
            </SortingDiv>
        </ClickAwayListener>
    );
}
