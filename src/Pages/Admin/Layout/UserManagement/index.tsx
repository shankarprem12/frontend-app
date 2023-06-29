import { ChangeEvent, MouseEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";

import { makeStyles } from "@material-ui/core";
import InfoIcon from "@mui/icons-material/Info";
import IosShareIcon from "@mui/icons-material/IosShare";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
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
    TableContainer,
} from "@mui/material";
import {
    iconButtonStyle,
    TableCellBoxStyle,
    optionTableCellStyle,
} from "./style";
import {
    HeadCell,
    EnhancedTableProps,
    EnhancedTableToolbarProps,
} from "./UserManagement";

import { borderRadius } from "../index";
import Urls from "../../../../utils/Urls";
import { SelectorInterface } from "../../../..";
import { scrollToTop } from "../../../../global";
import Loader from "../../../../Components/Loader";
import UserRoles from "../../../../utils/UserRoles";
import BasicTabs from "../../../../Components/Admin/Tabs";
import { useGetAllUsersQuery } from "../../../../Redux/Api/api";
import AdminTooltip from "../../../../Components/Admin/AdminTooltip";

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

const recordsPerPage = 10;

const useStyles = makeStyles({
    cell: {
        padding: "10px 16px",
    },
});

function EnhancedTableHead(props: EnhancedTableProps) {
    // const { onSelectAllClick, numSelected, rowCount } = props;
    // const { numSelected, rowCount } = props;

    return (
        <TableHead>
            <TableRow>
                {/* <TableCell padding="checkbox">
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
                </TableCell> */}
                {headCells.map((headCell: HeadCell) => (
                    <TableCell
                        key={headCell.id}
                        align={headCell.align}
                        padding={headCell.disablePadding ? "none" : "normal"}
                        sx={{ paddingLeft: "1rem" }}
                    >
                        <Typography
                            style={{
                                fontWeight: "var(--font500)",
                                textTransform: "capitalize",
                            }}
                        >
                            {headCell.label}
                        </Typography>
                    </TableCell>
                ))}
            </TableRow>
        </TableHead>
    );
}

function EnhancedTableToolbar({
    userRole,
}: // numSelected,
EnhancedTableToolbarProps) {
    const userType = userRole === UserRoles.PLAYER ? "players" : "coaches";

    return (
        <Toolbar
        // sx={{
        //     ...(numSelected > 0 && {
        //         bgcolor: (theme) =>
        //             alpha(
        //                 theme.palette.primary.main,
        //                 theme.palette.action.activatedOpacity
        //             ),
        //     }),
        // }}
        >
            {/* {numSelected > 0 ? (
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
            ) : ( */}
            <Typography
                sx={{
                    flex: "1 1 100%",
                    fontSize: "1.8rem",
                    fontWeight: "var(--font700)",
                    fontFamily: "var(--fontPoppins) !important",
                    textTransform: "capitalize",
                }}
                id="tableTitle"
                component="h1"
            >
                {userType}
            </Typography>
            {/* )}
            {numSelected > 0 ? (
                <AdminTooltip title="Disable Users">
                    <IconButton>
                        <PersonOffIcon />
                    </IconButton>
                </AdminTooltip>
            ) : ( */}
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
            {/* )} */}
        </Toolbar>
    );
}

export default function EnhancedTable() {
    const navigate = useNavigate();
    const classes = useStyles();
    const selector = useSelector((store: SelectorInterface) => store);
    const [searchParams, setSearchParams] = useSearchParams();

    // const [selected, setSelected] = useState<readonly string[]>([]);
    const [showMoreOptions, setShowMoreOptions] = useState<string>("");

    const pageFromParams = searchParams.get("page") || "1";
    const roleFromParams = searchParams.get("role") || "player";

    const reqObj = {
        url: `${Urls.ADMIN_URL}/${Urls.ADMIN_USERS}?role=${roleFromParams}&page=${pageFromParams}&recordsPerPage=${recordsPerPage}`,
        headers: {
            Authorization: `Bearer ${selector.authSlice.userAccessToken}`,
        },
    };
    const { data, isLoading, isFetching, isError } =
        useGetAllUsersQuery(reqObj);

    useEffect(() => {
        scrollToTop();
    }, []);

    useEffect(() => {
        searchParams.set("page", pageFromParams);
        searchParams.set("role", roleFromParams);
        setSearchParams(searchParams);
    }, [pageFromParams, roleFromParams]);

    const visibleRows = useMemo(
        () => data?.data?.players || data?.data.coaches,
        [data?.data]
    );

    // const handleSelectAllClick = (event: ChangeEvent<HTMLInputElement>) => {
    //     if (event.target.checked) {
    //         const newSelected = visibleRows?.map((n: any) => n.fullName);
    //         setSelected(newSelected);
    //         return;
    //     }
    //     setSelected([]);
    // };

    // const handleCheckboxClick = (event: MouseEvent<unknown>, name: string) => {
    //     event.stopPropagation();
    //     const selectedIndex = selected.indexOf(name);
    //     let newSelected: readonly string[] = [];

    //     if (selectedIndex === -1) {
    //         newSelected = newSelected.concat(selected, name);
    //     } else if (selectedIndex === 0) {
    //         newSelected = newSelected.concat(selected.slice(1));
    //     } else if (selectedIndex === selected.length - 1) {
    //         newSelected = newSelected.concat(selected.slice(0, -1));
    //     } else if (selectedIndex > 0) {
    //         newSelected = newSelected.concat(
    //             selected.slice(0, selectedIndex),
    //             selected.slice(selectedIndex + 1)
    //         );
    //     }

    //     setSelected(newSelected);
    // };

    // const isSelected = (name: string) => selected.indexOf(name) !== -1;

    const handlePageChange = (value: number) => {
        searchParams.set("page", String(value));
        setSearchParams(searchParams);
    };

    const handleDisableUser = (e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        console.log("disable user");
    };

    return (
        <>
            <BasicTabs userRole={roleFromParams} />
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
                        userRole={roleFromParams}
                        // numSelected={selected.length}
                    />
                    <TableContainer
                        sx={{
                            position: "relative",
                            minHeight: 250,
                            overflow: "hidden",
                        }}
                    >
                        {isLoading || isFetching ? (
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: 0,
                                    left: "50%",
                                    transform: "translate(-50%, 0)",
                                }}
                            >
                                <Loader minHeight="50vh" />
                            </Box>
                        ) : isError ? (
                            <Typography
                                sx={{ fontSize: "1.2rem", margin: "1.5rem" }}
                            >
                                Something went wrong !
                            </Typography>
                        ) : visibleRows.length ? (
                            <Table
                                sx={{ minWidth: 750 }}
                                aria-labelledby="tableTitle"
                            >
                                <EnhancedTableHead
                                // numSelected={selected.length}
                                // onSelectAllClick={handleSelectAllClick}
                                // rowCount={visibleRows?.length}
                                />
                                <TableBody>
                                    {visibleRows?.map(
                                        (row: any, index: number) => {
                                            // const isItemSelected = isSelected(
                                            //     row.fullName
                                            // );
                                            const labelId = `enhanced-table-checkbox-${index}`;

                                            return (
                                                <TableRow
                                                    hover
                                                    role="checkbox"
                                                    // aria-checked={
                                                    //     isItemSelected
                                                    // }
                                                    // selected={isItemSelected}
                                                    tabIndex={-1}
                                                    key={row?._id}
                                                    sx={{
                                                        cursor: "pointer",
                                                    }}
                                                    onMouseEnter={() =>
                                                        setShowMoreOptions(
                                                            row?._id
                                                        )
                                                    }
                                                    onMouseLeave={() =>
                                                        setShowMoreOptions("")
                                                    }
                                                    onClick={() =>
                                                        navigate(
                                                            `${String(
                                                                row?._id
                                                            )}?role=${roleFromParams}`
                                                        )
                                                    }
                                                >
                                                    {/* <TableCell padding="checkbox">
                                                        <Checkbox
                                                            color="primary"
                                                            checked={
                                                                isItemSelected
                                                            }
                                                            inputProps={{
                                                                "aria-labelledby":
                                                                    labelId,
                                                            }}
                                                            onClick={(event) =>
                                                                handleCheckboxClick(
                                                                    event,
                                                                    row.fullName
                                                                )
                                                            }
                                                        />
                                                    </TableCell> */}
                                                    <TableCell
                                                        component="th"
                                                        id={labelId}
                                                        scope="row"
                                                        padding="none"
                                                        align="left"
                                                        sx={{
                                                            paddingLeft: "1rem",
                                                            width: "25%",
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                                gap: "10px",
                                                                textTransform:
                                                                    "capitalize",
                                                            }}
                                                        >
                                                            <Avatar
                                                                alt={
                                                                    row?.fullName
                                                                }
                                                                src={
                                                                    row?.profileImage ||
                                                                    row?.fullName?.charAt(
                                                                        0
                                                                    ) ||
                                                                    ""
                                                                }
                                                                sx={{
                                                                    width: "1.8rem",
                                                                    height: "1.8rem",
                                                                }}
                                                            />
                                                            {row?.fullName}
                                                        </Box>
                                                    </TableCell>
                                                    <TableCell
                                                        align="left"
                                                        className={classes.cell}
                                                    >
                                                        {row?.email}
                                                    </TableCell>
                                                    <TableCell
                                                        align="center"
                                                        className={classes.cell}
                                                    >
                                                        {row?.registeredNumber}
                                                    </TableCell>
                                                    <TableCell
                                                        align="center"
                                                        className={classes.cell}
                                                        sx={{
                                                            textTransform:
                                                                "capitalize",
                                                        }}
                                                    >
                                                        {row?.gender}
                                                    </TableCell>
                                                    <TableCell
                                                        align="center"
                                                        className={classes.cell}
                                                        sx={{
                                                            ...optionTableCellStyle,
                                                            width: "10%",
                                                        }}
                                                    >
                                                        <Box
                                                            sx={{
                                                                ...TableCellBoxStyle,
                                                                visibility:
                                                                    showMoreOptions ===
                                                                    row?._id
                                                                        ? "visible"
                                                                        : "hidden",
                                                            }}
                                                        >
                                                            <AdminTooltip title="View Details">
                                                                <IconButton
                                                                    sx={
                                                                        iconButtonStyle
                                                                    }
                                                                >
                                                                    <InfoIcon />
                                                                </IconButton>
                                                            </AdminTooltip>
                                                            <AdminTooltip title="Blacklist">
                                                                <IconButton
                                                                    onClick={
                                                                        handleDisableUser
                                                                    }
                                                                    sx={
                                                                        iconButtonStyle
                                                                    }
                                                                >
                                                                    <PersonOffIcon />
                                                                </IconButton>
                                                            </AdminTooltip>
                                                        </Box>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        }
                                    )}
                                </TableBody>
                            </Table>
                        ) : (
                            <p style={{ paddingLeft: "1.5rem" }}>
                                Nothing to show
                            </p>
                        )}
                    </TableContainer>
                    {!isLoading &&
                        (visibleRows.length ? (
                            <Box
                                sx={{
                                    padding: "10px",
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    alignItems: "center",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: "0.85rem",
                                        marginRight: "1rem",
                                    }}
                                >
                                    {pageFromParams} of {data?.data.totalPages}{" "}
                                    pages
                                </Typography>
                                <IconButton
                                    disabled={pageFromParams === "1"}
                                    onClick={() =>
                                        handlePageChange(
                                            Number(pageFromParams) - 1
                                        )
                                    }
                                >
                                    <ChevronLeftIcon />
                                </IconButton>
                                <IconButton
                                    disabled={
                                        pageFromParams == data?.data.totalPages
                                    }
                                    onClick={() =>
                                        handlePageChange(
                                            Number(pageFromParams) + 1
                                        )
                                    }
                                >
                                    <ChevronRightIcon />
                                </IconButton>
                            </Box>
                        ) : null)}
                </Paper>
            </Box>
        </>
    );
}
