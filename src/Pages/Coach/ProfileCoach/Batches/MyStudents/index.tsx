import { MyStudentsDiv } from "./style";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";

function MyStudents() {
    return (
        <>
            <MyStudentsDiv>
                <table>
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Batch Name</th>
                            <th>Plan Type</th>
                            <th>Status</th>
                            <th>Renew Date</th>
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
                                <td>Monthly Plan</td>
                                <td className="payment-status">
                                    <span>Paid</span>
                                </td>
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
