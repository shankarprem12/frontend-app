import { ChangeEvent, MouseEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import { makeStyles } from "@material-ui/core";
import InfoIcon from "@mui/icons-material/Info";
import EditIcon from "@mui/icons-material/Edit";
import IosShareIcon from "@mui/icons-material/IosShare";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import {
    Box,
    alpha,
    Paper,
    Table,
    Avatar,
    Button,
    SvgIcon,
    Toolbar,
    Checkbox,
    TableRow,
    TableCell,
    TableHead,
    TableBody,
    Typography,
    IconButton,
    TableSortLabel,
    TableContainer,
    TablePagination,
} from "@mui/material";
import {
    Order,
    HeadCell,
    EnhancedTableProps,
    EnhancedTableToolbarProps,
} from "./UserManagement";
import {
    iconButtonStyle,
    TableCellBoxStyle,
    optionTableCellStyle,
} from "./style";

import { borderRadius } from "../index";
import { scrollToTop } from "../../../../global";
import BasicTabs from "../../../../Components/Admin/Tabs";
// import SearchBar from "../../../../Components/Admin/SearchBar";
import AdminTooltip from "../../../../Components/Admin/AdminTooltip";
import UserRoles from "../../../../utils/UserRoles";

const rows = [
    {
        name: "Cupcake",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 1,
    },
    {
        name: "Donut",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 2,
    },
    {
        name: "Eclair",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 3,
    },
    {
        name: "Frozen yoghurt",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 4,
    },
    {
        name: "Gingerbread",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 5,
    },
    {
        name: "Honeycomb",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 6,
    },
    {
        name: "Ice cream sandwich",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 7,
    },
    {
        name: "Jelly Bean",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 8,
    },
    {
        name: "KitKat",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 9,
    },
    {
        name: "Lollipop",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 10,
    },
    {
        name: "Marshmallow",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 11,
    },
    {
        name: "Nougat",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 12,
    },
    {
        name: "Oreo",
        email: "abc@abc.com",
        contact: 9876543210,
        gender: "male",
        _id: 13,
    },
];
const headCells: readonly HeadCell[] = [
    {
        id: "name",
        disablePadding: true,
        label: "Name",
        align: "left",
    },
    {
        id: "email",
        disablePadding: false,
        label: "E-mail",
        align: "left",
    },
    {
        id: "contact",
        disablePadding: false,
        label: "Contact No.",
        align: "center",
    },
    {
        id: "gender",
        disablePadding: false,
        label: "gender",
        align: "center",
    },
    {
        id: "options",
        disablePadding: false,
        label: "",
        align: "center",
    },
];
const orderByName = "name";

const useStyles = makeStyles({
    cell: {
        padding: "10px 16px",
    },
});

function descendingComparator(a: any, b: any) {
    if (b[orderByName] < a[orderByName]) {
        return -1;
    }
    if (b[orderByName] > a[orderByName]) {
        return 1;
    }
    return 0;
}

function getComparator<Key extends keyof any>(
    order: Order
): (
    a: { [key in Key]: number | string },
    b: { [key in Key]: number | string }
) => number {
    return order === "desc"
        ? (a, b) => descendingComparator(a, b)
        : (a, b) => -descendingComparator(a, b);
}

function stableSort<T>(
    array: readonly T[],
    comparator: (a: T, b: T) => number
) {
    const stabilizedThis = array.map((el, index) => [el, index] as [T, number]);
    stabilizedThis.sort((a, b) => {
        const order = comparator(a[0], b[0]);
        if (order !== 0) {
            return order;
        }
        return a[1] - b[1];
    });
    return stabilizedThis.map((el) => el[0]);
}

function EnhancedTableHead(props: EnhancedTableProps) {
    const { onSelectAllClick, order, numSelected, rowCount, onRequestSort } =
        props;
    const createSortHandler =
        (property: any) => (event: MouseEvent<unknown>) => {
            onRequestSort(event, property);
        };

    return (
        <TableHead>
            <TableRow>
                <TableCell padding="checkbox">
                    <Checkbox
                        color="primary"
                        indeterminate={
                            numSelected > 0 && numSelected < rowCount
                        }
                        checked={rowCount > 0 && numSelected === rowCount}
                        onChange={onSelectAllClick}
                        inputProps={{
                            "aria-label": "select all users",
                        }}
                    />
                </TableCell>
                {headCells.map((headCell: HeadCell) => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.align}
                        padding={headCell.disablePadding ? "none" : "normal"}
                        sortDirection={order}
                        sx={{ paddingLeft: "1rem" }}
                    >
                        {headCell.id === orderByName ? (
                            <TableSortLabel
                                active={true}
                                direction={order}
                                onClick={createSortHandler(headCell.id)}
                            >
                                <Typography
                                    style={{ fontWeight: "var(--font500)" }}
                                >
                                    {headCell.label}
                                </Typography>
                            </TableSortLabel>
                        ) : (
                            <Typography
                                style={{
                                    fontWeight: "var(--font500)",
                                    textTransform: "capitalize",
                                }}
                            >
                                {headCell.label}
                            </Typography>
                        )}
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
}

function EnhancedTableToolbar(props: EnhancedTableToolbarProps) {
    const { numSelected, userRole } = props;

    const userType =
        userRole.split("-")[0] === UserRoles.PLAYER ? "players" : "coaches";

    return (
        <Toolbar
            sx={{
                ...(numSelected > 0 && {
                    bgcolor: (theme) =>
                        alpha(
                            theme.palette.primary.main,
                            theme.palette.action.activatedOpacity
                        ),
                }),
            }}
        >
            {numSelected > 0 ? (
                <Typography
                    sx={{
                        flex: "1 1 100%",
                    }}
                    color="inherit"
                    variant="subtitle1"
                    component="div"
                >
                    {numSelected} selected
                </Typography>
            ) : (
                <Typography
                    sx={{
                        flex: "1 1 100%",
                        fontSize: "1.5rem",
                        fontWeight: "var(--font700)",
                        fontFamily: "var(--fontPoppins) !important",
                        textTransform: "capitalize",
                    }}
                    id="tableTitle"
                    component="h1"
                >
                    {userType}
                </Typography>
            )}
            {numSelected > 0 ? (
                <AdminTooltip title="Disable Users">
                    <IconButton>
                        <PersonOffIcon />
                    </IconButton>
                </AdminTooltip>
            ) : (
                <Button
                    color="inherit"
                    startIcon={
                        <SvgIcon fontSize="small">
                            <IosShareIcon />
                        </SvgIcon>
                    }
                    sx={{
                        textTransform: "capitalize",
                        borderRadius,
                        padding: "8px",
                        width: "150px",
                    }}
                >
                    Export all
                </Button>
            )}
        </Toolbar>
    );
}

export default function EnhancedTable() {
    const navigate = useNavigate();
    const classes = useStyles();

    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(5);
    const [order, setOrder] = useState<Order>("asc");
    const [userRole, setUserRole] = useState<string>("player-tab");
    const [selected, setSelected] = useState<readonly string[]>([]);
    const [showMoreOptions, setShowMoreOptions] = useState<string>("");

    useEffect(() => {
        scrollToTop();
    }, []);

    const handleRequestSort = () => {
        const isAsc = order === "asc";
        setOrder(isAsc ? "desc" : "asc");
    };

    const handleSelectAllClick = (event: ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            const newSelected = rows.map((n) => n.name);
            setSelected(newSelected);
            return;
        }
        setSelected([]);
    };

    const handleCheckboxClick = (event: MouseEvent<unknown>, name: string) => {
        event.stopPropagation();
        const selectedIndex = selected.indexOf(name);
        let newSelected: readonly string[] = [];

        if (selectedIndex === -1) {
            newSelected = newSelected.concat(selected, name);
        } else if (selectedIndex === 0) {
            newSelected = newSelected.concat(selected.slice(1));
        } else if (selectedIndex === selected.length - 1) {
            newSelected = newSelected.concat(selected.slice(0, -1));
        } else if (selectedIndex > 0) {
            newSelected = newSelected.concat(
                selected.slice(0, selectedIndex),
                selected.slice(selectedIndex + 1)
            );
        }

        setSelected(newSelected);
    };

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const isSelected = (name: string) => selected.indexOf(name) !== -1;

    const visibleRows = useMemo(
        () =>
            stableSort(rows, getComparator(order)).slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage
            ),
        [order, page, rowsPerPage]
    );

    const handleEditUser = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        console.log("edit user");
    };

    const handleDisableUser = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        console.log("disable user");
    };

    return (
        <>
            <BasicTabs setUserRole={setUserRole}>
                {/* <SearchBar userRole={userRole} /> */}
            </BasicTabs>
            <Box sx={{ width: "100%" }}>
                <Paper
                    sx={{
                        width: "100%",
                        mb: 2,
                        borderRadius,
                        overflow: "hidden",
                    }}
                >
                    <EnhancedTableToolbar
                        userRole={userRole}
                        numSelected={selected.length}
                    />
                    <TableContainer>
                        <Table
                            sx={{ minWidth: 750 }}
                            aria-labelledby="tableTitle"
                        >
                            <EnhancedTableHead
                                numSelected={selected.length}
                                order={order}
                                onSelectAllClick={handleSelectAllClick}
                                onRequestSort={handleRequestSort}
                                rowCount={rows.length}
                            />
                            <TableBody>
                                {visibleRows.map((row: any, index) => {
                                    const isItemSelected = isSelected(row.name);
                                    const labelId = `enhanced-table-checkbox-${index}`;

                                    return (
                                        <TableRow
                                            hover
                                            role="checkbox"
                                            aria-checked={isItemSelected}
                                            tabIndex={-1}
                                            key={row.name}
                                            selected={isItemSelected}
                                            sx={{ cursor: "pointer" }}
                                            onMouseEnter={() =>
                                                setShowMoreOptions(row._id)
                                            }
                                            onMouseLeave={() =>
                                                setShowMoreOptions("")
                                            }
                                            onClick={() =>
                                                navigate(
                                                    `${String(row._id)}?role=${
                                                        userRole.split("-")[0]
                                                    }`
                                                )
                                            }
                                        >
                                            <TableCell padding="checkbox">
                                                <Checkbox
                                                    color="primary"
                                                    checked={isItemSelected}
                                                    inputProps={{
                                                        "aria-labelledby":
                                                            labelId,
                                                    }}
                                                    onClick={(event) =>
                                                        handleCheckboxClick(
                                                            event,
                                                            row.name
                                                        )
                                                    }
                                                />
                                            </TableCell>
                                            <TableCell
                                                component="th"
                                                id={labelId}
                                                scope="row"
                                                padding="none"
                                                align="left"
                                                sx={{ paddingLeft: "1rem" }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "10px",
                                                    }}
                                                >
                                                    <Avatar
                                                        alt={row.name}
                                                        src="/static/images/avatar/2.jpg"
                                                        sx={{
                                                            width: "1.8rem",
                                                            height: "1.8rem",
                                                        }}
                                                    />
                                                    {row.name}
                                                </Box>
                                            </TableCell>
                                            <TableCell
                                                align="left"
                                                className={classes.cell}
                                            >
                                                {row.email}
                                            </TableCell>
                                            <TableCell
                                                align="center"
                                                className={classes.cell}
                                            >
                                                {row.contact}
                                            </TableCell>
                                            <TableCell
                                                align="center"
                                                className={classes.cell}
                                                sx={{
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {row.gender}
                                            </TableCell>
                                            <TableCell
                                                align="center"
                                                className={classes.cell}
                                                sx={optionTableCellStyle}
                                            >
                                                <Box
                                                    sx={{
                                                        ...TableCellBoxStyle,
                                                        visibility:
                                                            showMoreOptions ===
                                                            row._id
                                                                ? "visible"
                                                                : "hidden",
                                                    }}
                                                >
                                                    <AdminTooltip title="View Details">
                                                        <IconButton
                                                            sx={iconButtonStyle}
                                                        >
                                                            <InfoIcon />
                                                        </IconButton>
                                                    </AdminTooltip>
                                                    <AdminTooltip title="Disable">
                                                        <IconButton
                                                            onClick={
                                                                handleDisableUser
                                                            }
                                                            sx={iconButtonStyle}
                                                        >
                                                            <PersonOffIcon />
                                                        </IconButton>
                                                    </AdminTooltip>
                                                    <AdminTooltip title="Edit">
                                                        <IconButton
                                                            onClick={
                                                                handleEditUser
                                                            }
                                                            sx={iconButtonStyle}
                                                        >
                                                            <EditIcon />
                                                        </IconButton>
                                                    </AdminTooltip>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={rows.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Paper>
            </Box>
        </>
    );
}
