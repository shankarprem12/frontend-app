import {
    Table,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    Typography,
    TableContainer,
} from "@mui/material";
import { PlayerSessionTableInterface } from "./PlayerSessionTable";

function PlayerSessionTable({ sessions }: PlayerSessionTableInterface) {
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
                Joined Sessions
            </Typography>

            {sessions?.length ? (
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
                            <TableCell align="center">Coach</TableCell>
                            <TableCell align="center">Sport</TableCell>
                            <TableCell align="center">Status</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {sessions?.map((item) => (
                            <TableRow
                                key={item._id}
                                sx={{
                                    "&:last-child td, &:last-child th": {
                                        border: 0,
                                    },
                                }}
                            >
                                <TableCell component="th" scope="row">
                                    {item.batchName}
                                </TableCell>
                                <TableCell align="center">
                                    {item.coach.fullName}
                                </TableCell>
                                <TableCell align="center">
                                    {item.sport.name}
                                </TableCell>
                                <TableCell align="center">
                                    {item.status}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            ) : (
                <p style={{ paddingLeft: "1.5rem" }}>
                    No batch joined till now
                </p>
            )}
        </TableContainer>
    );
}

export default PlayerSessionTable;
