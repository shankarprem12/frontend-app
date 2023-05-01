import { MyStudentsDiv } from "./style";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";

function MyStudents() {
    return (
        <>
            <MyStudentsDiv>
                <table>
                    <thead>
                        <tr>
                            <th>Player Name</th>
                            <th>Batch Name</th>
                            <th>Joining Date</th>
                            <th>Plan Type</th>
                            <th>Status</th>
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
