import {
    Table,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    Typography,
    TableContainer,
} from "@mui/material";
import { CoachBatchesTableInterface } from "./CoachBatchTable";

function CoachBatchesTable({ batches }: CoachBatchesTableInterface) {
    return (
        <TableContainer
            sx={{
                width: "calc(100% + 3rem)",
                margin: "1rem 0 0 -1.5rem",
            }}
        >
            <Typography
                variant="h5"
                sx={{
                    marginLeft: "1.5rem",
                    fontWeight: "var(--font500)",
                    textDecoration: "underline",
                    fontSize: "1.2rem",
                    marginBottom: "1rem",
                }}
            >
                Batches
            </Typography>

            {batches?.length ? (
                <Table
                    sx={{
                        minWidth: 650,
                        tableLayout: "fixed",
                        "& >*": { textTransform: "capitalize" },
                        "& td, & th": { padding: "1rem 1.5rem" },
                    }}
                    aria-label="player-session-table"
                >
                    <TableHead>
                        <TableRow>
                            <TableCell>Batch Name</TableCell>
                            <TableCell align="center">Batch Strength</TableCell>
                            <TableCell align="center">
                                Current Strength
                            </TableCell>
                            <TableCell align="center">Gender</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {batches?.map((item) => (
                            <TableRow
                                key={item?._id}
                                sx={{
                                    "&:last-child td, &:last-child th": {
                                        border: 0,
                                    },
                                }}
                            >
                                <TableCell component="th" scope="row">
                                    {item?.batchName}
                                </TableCell>
                                <TableCell align="center">
                                    {item?.batchStrength}
                                </TableCell>
                                <TableCell align="center">
                                    {item?.currentStrength || "0"}
                                </TableCell>
                                <TableCell align="center">
                                    {item?.gender}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                <p style={{ paddingLeft: "1.5rem" }}>
                    No batch created till now
                </p>
            )}
        </TableContainer>
    );
}

export default CoachBatchesTable;
