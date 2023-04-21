// import { MyStudentsDiv } from "./style";
import DataTable from "react-data-table-component";
import studentTableDp from "../../../../../Assets/studentTableDp.svg";
import { MyStudentsDiv } from "./style";

function MyStudents() {
    const columns = [
        {
            name: "",
            selector: (row: any) => row.studentImg,
            Cell: (props: any) => <img src={props} width={60} alt="player" />,
        },
        {
            name: "Student Name",
            selector: (row: any) => row.studentName,
        },
        {
            name: "Batch Name",
            selector: (row: any) => row.batchName,
        },
        {
            name: "Plan Type",
            selector: (row: any) => row.planType,
        },
        {
            name: "Status",
            selector: (row: any) => row.status,
        },
        {
            name: "Renew Date",
            selector: (row: any) => row.renewDate,
        },
    ];

    const data = [
        {
            id: 1,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 2,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 3,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 4,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 5,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 6,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
        {
            id: 7,
            studentImg: studentTableDp,
            studentName: "Sarthak",
            batchName: "Batch - 1",
            planType: "Monthly Plan",
            status: "Paid",
            renewDate: "20-05-23",
        },
    ];

    return (
        <>
            <MyStudentsDiv>
                <table>
                    <thead>
                        <tr>
                            {/* <th></th> */}
                            <th>Student Name</th>
                            <th>Batch Name</th>
                            <th>Plan Type</th>
                            <th>Status</th>
                            <th>Renew Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from(Array(10).keys()).map(
                            (item: number, index: any) => (
                                <tr key={item}>
                                    {/* <td>
                                        <span
                                            id={index}
                                            className="checkbox"
                                        ></span>
                                    </td> */}
                                    <td>
                                        <img
                                            src={studentTableDp}
                                            alt="player"
                                        />
                                        Sarthak
                                    </td>
                                    <td>Batch - 1</td>
                                    <td>Monthly Plan</td>
                                    <td className="payment-status">
                                        <span>Paid</span>
                                    </td>
                                    <td>20-05-23</td>
                                </tr>
                            )
                        )}
                    </tbody>
                </table>
            </MyStudentsDiv>
            {/* <DataTable selectableRows columns={columns} data={data} /> */}
        </>
    );
}

export default MyStudents;
