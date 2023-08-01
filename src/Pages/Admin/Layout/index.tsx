import { Suspense, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Outlet, useLocation, useNavigate } from "react-router";
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import {
    Box,
    Chip,
    List,
    Menu,
    alpha,
    Avatar,
    Button,
    Divider,
    Toolbar,
    MenuItem,
    ListItem,
    Typography,
    IconButton,
    ButtonBase,
    Breadcrumbs,
    CssBaseline,
    ListItemIcon,
    ListItemText,
    ListItemButton,
} from "@mui/material";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";

import { withStyles } from "@material-ui/core";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import Logout from "@mui/icons-material/Logout";
import GroupIcon from "@mui/icons-material/Group";
import BarChartIcon from "@mui/icons-material/BarChart";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import { StyledDiv } from "./style";
import { AppBarProps } from "./Layout";
import Paths from "../../../utils/Paths";
import { SelectorInterface } from "../../..";
import Loader from "../../../Components/Loader";
import UserRoles from "../../../utils/UserRoles";
import mainLogo from "../../../Assets/mainLogo.webp";
import { setShowModal } from "../../../Redux/Slices/ModalSlice";
import AdminTooltip from "../../../Components/Admin/AdminTooltip";

const drawerWidth = 240;
export const borderRadius = "12px";
export const boxShadow =
    "rgba(0, 0, 0, 0.07) 0px 5px 22px, rgba(0, 0, 0, 0.03) 0px 0px 0px 0.5px";

const listItemLinks = [
    { title: "Dashboard", route: Paths.ADMIN },
    { title: "User Management", route: Paths.USER_MANAGEMENT },
    { title: "Transactions", route: Paths.TRANSACTIONS },
];

const styles = {
    myTextStyle: {
        textTransform: "capitalize",
        fontSize: "0.8rem",

        "&:hover": {
            color: "black",
        },
    },
};
const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
    background: "var(--admin-sidenav-bg)",
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    background: "var(--admin-sidenav-bg)",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(open && {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
    }),
    ...(!open && {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
    }),
}));

function Layout(props: any) {
    const theme = useTheme();
    const { pathname } = useLocation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);

    const [open, setOpen] = useState<boolean>(true);
    const [idForTooltip, setIdForTooltip] = useState<string>("");
    const [activeSidenavLink, setActiveSidenavLink] = useState<string>("");
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [breadCrumbsArray, setBreadCrumbsArray] = useState<string[]>([]);

    const openMenu = Boolean(anchorEl);
    const userDetails = selector.adminSlice.userProfileDetails;
    const arr = pathname.split("/").filter((item) => item);

    useEffect(() => {
        const urlPathArray = arr.map((item, index) => {
            if (index === 2) return "User Profile";
            else return item;
        });
        setBreadCrumbsArray(urlPathArray);
    }, [userDetails, pathname]);

    const isDashboardLinkActive =
        pathname === Paths.ADMIN || pathname === `${Paths.ADMIN}/`;
    const isPageUserManagemant =
        pathname === `${Paths.ADMIN}/${Paths.USER_MANAGEMENT}`;
    const isPageTransactions =
        pathname === `${Paths.ADMIN}/${Paths.TRANSACTIONS}`;

    useEffect(() => {
        if (isDashboardLinkActive) setActiveSidenavLink("Dashboard");
        else if (arr.includes(Paths.USER_MANAGEMENT))
            setActiveSidenavLink("User Management");
        else if (isPageTransactions) setActiveSidenavLink("Transactions");
    }, [pathname]);

    const handleAvatarClick = (event: any) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleNavigateBack = () => {
        if (isPageUserManagemant) {
            navigate(`${Paths.ADMIN}`);
        } else navigate(-1);
    };

    return (
        <StyledDiv>
            <CssBaseline />
            <AppBar
                position="fixed"
                open={open}
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={() => setOpen(true)}
                        edge="start"
                        sx={{
                            marginRight: 5,
                            ...(open && { display: "none" }),
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Button
                        sx={{
                            fontStyle: "italic",
                            color: "white",
                            fontSize: "1.2rem",
                            textTransform: "capitalize",
                            letterSpacing: "2px",
                        }}
                        onClick={() => navigate(Paths.ADMIN)}
                    >
                        SportZentric
                    </Button>
                </Toolbar>

                <Avatar
                    alt="A"
                    src="null"
                    sx={{
                        marginRight: "24px",
                        cursor: "pointer",
                        background: "white",
                        color: "black",
                    }}
                    onClick={handleAvatarClick}
                />

                <Menu
                    id="account-menu"
                    anchorEl={anchorEl}
                    open={openMenu}
                    onClose={handleClose}
                    onClick={handleClose}
                    PaperProps={{
                        elevation: 0,
                        sx: {
                            overflow: "visible",
                            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                            mt: 1.5,
                            padding: "5px 0 0",
                            width: 200,
                            borderRadius,

                            "&:before": {
                                content: '""',
                                display: "block",
                                position: "absolute",
                                top: 0,
                                right: 16,
                                width: 10,
                                height: 10,
                                bgcolor: "background.paper",
                                transform: "translateY(-50%) rotate(45deg)",
                                zIndex: 0,
                            },
                        },
                    }}
                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                >
                    <Box
                        sx={{
                            fontFamily: "Roboto, sans-serif !important",
                            padding: "0 20px 5px",
                            fontSize: "14px",
                            fontWeight: "var(--font500)",
                            letterSpacing: "1px",
                        }}
                    >
                        ACCOUNT
                    </Box>
                    <Box
                        sx={{
                            fontFamily: "Roboto, sans-serif !important",
                            padding: "0 20px",
                            marginBottom: 2,
                            fontSize: "14px",
                            letterSpacing: "0.5px",
                        }}
                    >
                        SportZentric | Admin
                    </Box>
                    <Divider />
                    <MenuItem
                        onClick={() => {
                            dispatch(setShowModal(true));
                            handleClose();
                        }}
                        sx={{
                            fontFamily: "Roboto, sans-serif !important",
                            padding: "5px 5px 5px 10px",
                            margin: "8px auto 0",
                            width: "90%",
                            borderRadius: "5px",
                            transition: "200ms ease",
                        }}
                    >
                        <ListItemIcon>
                            <Logout fontSize="small" />
                        </ListItemIcon>
                        Logout
                    </MenuItem>
                </Menu>
            </AppBar>

            <Drawer variant="permanent" open={open}>
                <DrawerHeader
                    sx={{ gap: "10px", justifyContent: "space-between" }}
                >
                    <Avatar alt="SportZentric logo" src={mainLogo} />
                    <IconButton onClick={() => setOpen(false)}>
                        {theme.direction === "rtl" ? (
                            <ChevronRightIcon sx={{ color: "white" }} />
                        ) : (
                            <ChevronLeftIcon sx={{ color: "white" }} />
                        )}
                    </IconButton>
                </DrawerHeader>
                <Divider sx={{ borderColor: "gray" }} />
                <List
                    sx={{
                        padding: "8px 10px",
                    }}
                >
                    {listItemLinks.map(
                        (item: { title: string; route: string }) => {
                            return (
                                <AdminTooltip
                                    key={item.title}
                                    placement="right"
                                    title={item.title}
                                    shouldOpen={
                                        !open && idForTooltip === item.title
                                    }
                                >
                                    <ListItem
                                        disablePadding
                                        onClick={() => setIdForTooltip("")}
                                        onMouseEnter={() =>
                                            setIdForTooltip(item.title)
                                        }
                                        onMouseLeave={() => setIdForTooltip("")}
                                        sx={{
                                            display: "block",
                                            color: "white",
                                            borderRadius,
                                            overflow: "hidden",
                                            mb: 1,
                                            transition: "300ms ease",
                                            bgcolor: (theme) =>
                                                activeSidenavLink === item.title
                                                    ? alpha(
                                                          theme.palette.primary
                                                              .main,
                                                          1
                                                      )
                                                    : "",
                                            "&:hover": {
                                                bgcolor: (theme) =>
                                                    activeSidenavLink ===
                                                    item.title
                                                        ? ""
                                                        : alpha(
                                                              theme.palette
                                                                  .primary.main,
                                                              theme.palette
                                                                  .action
                                                                  .activatedOpacity
                                                          ),
                                            },
                                        }}
                                    >
                                        <ListItemButton
                                            sx={{
                                                minHeight: 35,
                                                justifyContent: open
                                                    ? "initial"
                                                    : "center",
                                                padding: "5px 20px",
                                                borderRadius,
                                            }}
                                            onClick={() => navigate(item.route)}
                                        >
                                            <ListItemIcon
                                                sx={{
                                                    minWidth: 0,
                                                    mr: open ? "10px" : "auto",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                {item.title === "Dashboard" ? (
                                                    <BarChartIcon
                                                        sx={{ color: "white" }}
                                                    />
                                                ) : item.title ===
                                                  "User Management" ? (
                                                    <GroupIcon
                                                        sx={{ color: "white" }}
                                                    />
                                                ) : item.title ===
                                                  "Transactions" ? (
                                                    <CurrencyRupeeIcon
                                                        sx={{ color: "white" }}
                                                    />
                                                ) : null}
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={item.title}
                                                sx={{
                                                    opacity: open ? 1 : 0,
                                                }}
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                </AdminTooltip>
                            );
                        }
                    )}
                </List>
            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    background: "var(--admin-breadcrumbs)",
                    minHeight: "100vh",

                    "& .MuiBreadcrumbs-separator": {
                        margin: 0,
                    },
                }}
            >
                <DrawerHeader />
                <Box
                    sx={{
                        display: "flex",
                        gap: "1rem",
                        alignItems: "flex-start",
                    }}
                >
                    {breadCrumbsArray.length > 1 && (
                        <AdminTooltip title="Back">
                            <IconButton
                                sx={{ margin: "-5px -6px 0 -1rem" }}
                                onClick={handleNavigateBack}
                            >
                                <ChevronLeftIcon fontSize="small" />
                            </IconButton>
                        </AdminTooltip>
                    )}

                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" />}
                        aria-label="breadcrumb"
                        sx={{
                            width: "calc(100% + 48px)",
                            padding: "5px 15px",
                            marginLeft: "-24px !important",
                            mb: "20px !important",
                            mt: "-10px !important",

                            "> ol": {
                                gap: "0.5rem",
                                marginTop: "2px",
                            },
                        }}
                    >
                        {breadCrumbsArray?.map((item, index) => {
                            const title = item.split("-");
                            const routeTo = `/${breadCrumbsArray
                                .slice(0, index + 1)
                                .join("/")}`;

                            const isLastItem =
                                breadCrumbsArray[
                                    breadCrumbsArray.length - 1
                                ] === item;

                            return (
                                <div key={item}>
                                    {isLastItem &&
                                    breadCrumbsArray?.length > 1 ? (
                                        <Typography
                                            sx={{
                                                textTransform: "capitalize",
                                                fontSize: "0.8rem",
                                                cursor: "default",
                                            }}
                                        >
                                            {title.map((item) =>
                                                item.concat(" ")
                                            )}
                                        </Typography>
                                    ) : (
                                        <Link to={routeTo}>
                                            {item === UserRoles.ADMIN ? (
                                                <ButtonBase
                                                    color="inherit"
                                                    sx={{
                                                        borderRadius: "30px",
                                                        padding:
                                                            item !==
                                                            UserRoles.ADMIN
                                                                ? "3px 10px"
                                                                : "",
                                                    }}
                                                >
                                                    <Chip
                                                        icon={
                                                            <HomeIcon
                                                                sx={{
                                                                    width: "1.2rem",
                                                                }}
                                                            />
                                                        }
                                                        label="Home"
                                                        style={{
                                                            textTransform:
                                                                "capitalize",
                                                            display: "flex",
                                                            alignItems:
                                                                "center",
                                                            cursor: "pointer",
                                                            fontSize: "0.8rem",
                                                        }}
                                                    />
                                                </ButtonBase>
                                            ) : (
                                                <Typography
                                                    className={
                                                        props.classes
                                                            .myTextStyle
                                                    }
                                                >
                                                    {title.map(
                                                        (item) => item + " "
                                                    )}
                                                </Typography>
                                            )}
                                        </Link>
                                    )}
                                </div>
                            );
                        })}
                    </Breadcrumbs>
                </Box>
                <section>
                    <Suspense fallback={<Loader />}>
                        <Outlet />
                    </Suspense>
                </section>
            </Box>
        </StyledDiv>
    );
}

// @ts-ignore
export default withStyles(styles)(Layout);
