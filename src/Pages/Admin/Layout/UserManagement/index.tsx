import { useRef, useMemo, useState, useEffect, ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import dayjs from "dayjs";
import { Data } from "react-csv/components/CommonPropTypes";

import { CSVLink } from "react-csv";
import InfoIcon from "@mui/icons-material/Info";
import CloseIcon from "@mui/icons-material/Close";
import IosShareIcon from "@mui/icons-material/IosShare";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PersonOffTwoToneIcon from "@mui/icons-material/PersonOffTwoTone";
import PersonOutlineTwoToneIcon from "@mui/icons-material/PersonOutlineTwoTone";
import {
    Box,
    Stack,
    Paper,
    Table,
    Avatar,
    Button,
    SvgIcon,
    Toolbar,
    TableRow,
    TableCell,
    TableHead,
    TextField,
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
    CsvHeaders,
    EnhancedTableProps,
    EnhancedTableToolbarProps,
} from "./UserManagement";
import {
    useGetAllUsersQuery,
    useBlacklistUserMutation,
    useGetUserCsvDataMutation,
} from "../../../../Redux/Api/api";
import { borderRadius } from "../index";
import Urls from "../../../../utils/Urls";
import { SelectorInterface } from "../../../..";
import UserRoles from "../../../../utils/UserRoles";
import { useStyles } from "../../../../Style/Theme";
import { usersCsvHeaders } from "../../../../utils/CsvFileHeaders";
import { openSnackbarFunction, scrollToTop } from "../../../../global";
import { setShowAdminModal } from "../../../../Redux/Slices/ModalSlice";

import Loader from "../../../../Components/Loader";
import BasicTabs from "../../../../Components/Admin/Tabs";
import AdminModal from "../../../../Components/Admin/AdminModal";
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
let userId = "";
let userBlacklistStatusInBackend = false;

function EnhancedTableHead(_props: EnhancedTableProps) {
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
    showExportCsvButton,
}: // numSelected,
EnhancedTableToolbarProps) {
    const dispatch = useDispatch();
    const csvButtonRef = useRef<any>(null);
    const selector = useSelector((store: SelectorInterface) => store);
    const userAccessToken = selector.authSlice.userAccessToken;

    const userType = userRole === UserRoles.PLAYER ? "players" : "coaches";
    const userCsvType =
        userRole === UserRoles.PLAYER ? "getPlayers" : "getCoaches";
    const [getUserCsvData, { isLoading }] = useGetUserCsvDataMutation();
    const [userCsvData, setUserCsvData] = useState<Data[]>([]);
    const [csvHeaderList, setCsvHeaderList] = useState<readonly CsvHeaders[]>(
        []
    );

    useEffect(() => {
        if (userCsvData.length) {
            csvButtonRef.current.link.click();
        }
    }, [userCsvData]);

    useEffect(() => {
        const headerList = usersCsvHeaders.filter((item) =>
            userCsvType === "getPlayers" ? item.isPlayer : item.isCoach
        );
        setCsvHeaderList(headerList);
    }, [userCsvType]);

    const handleExportCsv = async () => {
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.ADMIN_CSV_REPORT}?reportType=${userCsvType}`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
        };

        try {
            const response: any = await getUserCsvData(reqObject).unwrap();
            if (response?.success) {
                const newData = response?.data.map(({ dob, ...rest }: any) => ({
                    ...rest,
                    dob: dayjs(dob).format("DD/MM/YYYY"),
                    registeredNumber: Number(rest.registeredNumber)
                        .toLocaleString()
                        .replace(/,/g, " "),

                    // ***** COACH SPECIFIC DETAILS *****
                    batches: rest.batches?.map(
                        (item: { batchName: string }) => item?.batchName
                    ),
                    location: rest.location?.formattedAddress,
                    sportsExperties: rest.sportsExperties?.map(
                        (item: { name: string }) => item?.name
                    ),
                    trainingLocations: rest.trainingLocations?.map(
                        (item: any) => item?.location?.formattedAddress
                    ),

                    // ***** PLAYER SPECIFIC DETAILS *****
                    preferredSports: rest.preferredSports?.map(
                        (item: { name: string }) => item?.name
                    ),
                    sessions: rest?.sessions?.map(
                        (item: {
                            batchName: string;
                            coachName: string;
                            sportName: string;
                            status: string;
                        }) =>
                            `BATCH: ${item?.batchName}, COACH: ${item?.coachName}, SPORTS: ${item?.sportName}, STATUS: ${item?.status} \n`
                    ),
                }));
                setUserCsvData(newData);
                openSnackbarFunction(
                    dispatch,
                    "CSV downloaded successfully",
                    "success"
                );
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
        }
    };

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

            {showExportCsvButton ? (
                <>
                    <CSVLink
                        data={userCsvData}
                        headers={csvHeaderList as any}
                        filename={`SportZentric-all-${userType}.csv`}
                        ref={csvButtonRef}
                    />
                    <Button
                        color="inherit"
                        disabled={isLoading}
                        onClick={handleExportCsv}
                        startIcon={
                            <SvgIcon fontSize="small">
                                <IosShareIcon />
                            </SvgIcon>
                        }
                        sx={{
                            borderRadius,
                            padding: "8px",
                            width: "150px",
                        }}
                    >
                        {isLoading ? "Exporting..." : "Export all"}
                    </Button>
                </>
            ) : null}
            {/* )} */}
        </Toolbar>
    );
}

export default function EnhancedTable() {
    const classes = useStyles();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const selector = useSelector((store: SelectorInterface) => store);
    const [searchParams, setSearchParams] = useSearchParams();
    const [blacklistUser] = useBlacklistUserMutation();

    // const [selected, setSelected] = useState<readonly string[]>([]);
    const [showMoreOptions, setShowMoreOptions] = useState<string>("");
    const [blacklistReason, setBlacklistReason] = useState<string>("");
    const [searchUserName, setSearchUserName] = useState<string>("");
    // const [isBlacklisting, setIsBlacklisting] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const pageFromParams = searchParams.get("page") || "1";
    const roleFromParams = searchParams.get("role") || "player";
    const userAccessToken = selector.authSlice.userAccessToken;

    const reqObj = {
        url: `${Urls.ADMIN_URL}/${
            Urls.ADMIN_USERS
        }?role=${roleFromParams}&page=${pageFromParams}&recordsPerPage=${recordsPerPage}&searchQuery=${searchUserName.toLowerCase()}`,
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

    const handleBlacklistModalClose = () => {
        dispatch(setShowAdminModal(false));
        setBlacklistReason("");
        userId = "";
    };

    const handleBlacklistUser = async () => {
        const reqObject = {
            url: `${Urls.ADMIN_URL}/${Urls.ADMIN_USERS}/blacklist`,
            headers: {
                Authorization: `Bearer ${userAccessToken}`,
            },
            body: {
                role: roleFromParams,
                resourceId: userId,
                blacklistReason,
                blacklist: !userBlacklistStatusInBackend,
            },
        };

        try {
            setLoading(true);
            const response: any = await blacklistUser(reqObject).unwrap();
            if (response?.success) {
                openSnackbarFunction(
                    dispatch,
                    String(
                        response?.message.charAt(0).toUpperCase() +
                            response?.message.slice(1)
                    ),
                    "success"
                );
                setBlacklistReason("");
                handleBlacklistModalClose();
                setLoading(false);
            }
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(dispatch, error?.data.message, "error");
            setLoading(false);
        }
    };

    return isError ? (
        <Typography sx={{ fontSize: "1.2rem", margin: "1.5rem" }}>
            Something went wrong !
        </Typography>
    ) : (
        <>
            <BasicTabs searchNameSetterFunc={setSearchUserName} />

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
                        showExportCsvButton={visibleRows?.length}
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
                            <Loader />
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
                                                        textDecoration:
                                                            row?.isBlacklisted
                                                                ? "line-through"
                                                                : "none",
                                                        backgroundColor:
                                                            row?.isBlacklisted
                                                                ? "var(--admin-inactive-color)"
                                                                : "",

                                                        "&:hover": {
                                                            background:
                                                                row?.isBlacklisted
                                                                    ? "var(--admin-inactive-color) !important"
                                                                    : "",
                                                        },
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

                                                            <AdminTooltip
                                                                title={
                                                                    row?.isBlacklisted
                                                                        ? "Un-blacklist"
                                                                        : "Blacklist"
                                                                }
                                                            >
                                                                <IconButton
                                                                    onClick={(
                                                                        e
                                                                    ) => {
                                                                        e.stopPropagation();
                                                                        dispatch(
                                                                            setShowAdminModal(
                                                                                true
                                                                            )
                                                                        );
                                                                        userId =
                                                                            row?._id;
                                                                        userBlacklistStatusInBackend =
                                                                            row?.isBlacklisted;
                                                                    }}
                                                                    sx={
                                                                        iconButtonStyle
                                                                    }
                                                                >
                                                                    {row?.isBlacklisted ? (
                                                                        <PersonOutlineTwoToneIcon color="primary" />
                                                                    ) : (
                                                                        <PersonOffTwoToneIcon color="error" />
                                                                    )}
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

            <AdminModal setterFunc={setBlacklistReason}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-end",
                    }}
                >
                    <CloseIcon
                        sx={{
                            margin: "-8px -20px 0 0",
                            cursor: "pointer",
                            fontSize: "1.5rem",
                            position: "absolute",
                        }}
                        onClick={handleBlacklistModalClose}
                    />
                    <Typography variant="h6">
                        Are you sure you want to{" "}
                        {userBlacklistStatusInBackend ? (
                            <span style={{ display: "inline-block" }}>
                                UN-BLACKLIST
                            </span>
                        ) : (
                            <span>BLACKLIST</span>
                        )}{" "}
                        this user ?
                    </Typography>

                    {!userBlacklistStatusInBackend && (
                        <TextField
                            multiline
                            rows={3}
                            fullWidth={true}
                            type="text"
                            label="Reason to blacklist"
                            variant="outlined"
                            helperText="* Optional field"
                            value={blacklistReason}
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                                setBlacklistReason(e.target.value)
                            }
                            FormHelperTextProps={{
                                classes: {
                                    root: classes.helperText,
                                },
                            }}
                            InputProps={{
                                style: {
                                    borderRadius,
                                    height: "90px",
                                    margin: "0 !important",
                                },
                            }}
                            sx={{
                                margin: "1rem 0",
                            }}
                        />
                    )}

                    <Stack
                        width="100%"
                        direction="row"
                        alignItems="center"
                        justifyContent="flex-end"
                        gap="1rem"
                        marginTop={userBlacklistStatusInBackend ? "2rem" : 0}
                    >
                        <Button
                            disableElevation
                            disableRipple
                            type="button"
                            variant="outlined"
                            sx={{ borderRadius: "12px" }}
                            onClick={handleBlacklistModalClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            disableElevation
                            disabled={loading}
                            type="button"
                            variant="contained"
                            sx={{ borderRadius: "12px", width: "90px" }}
                            onClick={handleBlacklistUser}
                        >
                            {loading ? "Loading..." : "Yes"}
                        </Button>
                    </Stack>
                </Box>
            </AdminModal>
        </>
    );
}
