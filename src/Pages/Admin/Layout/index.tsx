import { Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { Outlet, useLocation, useNavigate } from "react-router";
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import {
    Box,
    Chip,
    List,
    Avatar,
    Button,
    Divider,
    Toolbar,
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
import GroupIcon from "@mui/icons-material/Group";
import BarChartIcon from "@mui/icons-material/BarChart";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

import { AppBarProps } from "./Layout";
import Paths from "../../../utils/Paths";
import Loader from "../../../Components/Loader";
import small_default_dp from "../../../Assets/small_default_dp.svg";

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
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

const listItemLinks = [
    { title: "Dashboard", route: Paths.ADMIN },
    { title: "User Management", route: Paths.USER_MANAGEMENT },
];

const styles = {
    myTextStyle: {
        textTransform: "capitalize",
        "&:hover": {
            textDecoration: "underline",
        },
    },
};

const adminText = "admin";

function Layout(props: any) {
    const theme = useTheme();
    const url = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState<boolean>(false);

    const breadCrumbsArray = url.pathname.split("/").filter((item) => item);

    return (
        <Box sx={{ display: "flex" }}>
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
                    alt="Remy Sharp"
                    src={small_default_dp}
                    sx={{ marginRight: "24px" }}
                />
            </AppBar>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader>
                    <IconButton onClick={() => setOpen(false)}>
                        {theme.direction === "rtl" ? (
                            <ChevronRightIcon />
                        ) : (
                            <ChevronLeftIcon />
                        )}
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    {listItemLinks.map(
                        (item: { title: string; route: string }) => {
                            return (
                                <ListItem
                                    key={item.title}
                                    disablePadding
                                    sx={{ display: "block" }}
                                >
                                    <ListItemButton
                                        sx={{
                                            minHeight: 48,
                                            justifyContent: open
                                                ? "initial"
                                                : "center",
                                            px: 2.5,
                                        }}
                                        onClick={() => navigate(item.route)}
                                    >
                                        <ListItemIcon
                                            sx={{
                                                minWidth: 0,
                                                mr: open ? 3 : "auto",
                                                justifyContent: "center",
                                            }}
                                        >
                                            {item.title === "Dashboard" ? (
                                                <BarChartIcon />
                                            ) : item.title ===
                                              "User Management" ? (
                                                <GroupIcon />
                                            ) : null}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={item.title}
                                            sx={{ opacity: open ? 1 : 0 }}
                                        />
                                    </ListItemButton>
                                </ListItem>
                            );
                        }
                    )}
                </List>
            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <DrawerHeader />
                <Breadcrumbs
                    separator={<NavigateNextIcon fontSize="small" />}
                    aria-label="breadcrumb"
                    sx={{
                        width: "calc(100% + 48px)",
                        padding: "5px 15px",
                        marginLeft: "-24px !important",
                        mb: "20px !important",
                        mt: "-10px !important",
                    }}
                >
                    {breadCrumbsArray.map((item, index) => {
                        const title = item.split("-");
                        const routeTo = `/${breadCrumbsArray
                            .slice(0, index + 1)
                            .join("/")}`;

                        return (
                            <ButtonBase
                                key={index}
                                color="inherit"
                                sx={{
                                    borderRadius: "30px",
                                    padding:
                                        item !== adminText ? "3px 10px" : "",
                                }}
                            >
                                <Link to={routeTo}>
                                    {item === adminText ? (
                                        <Chip
                                            icon={<HomeIcon />}
                                            label="Home"
                                            style={{
                                                textTransform: "capitalize",
                                                display: "flex",
                                                alignItems: "center",
                                                cursor: "pointer",
                                            }}
                                        />
                                    ) : (
                                        <Typography
                                            className={
                                                props.classes.myTextStyle
                                            }
                                        >
                                            {title.map((item) => item + " ")}
                                        </Typography>
                                    )}
                                </Link>
                            </ButtonBase>
                        );
                    })}
                </Breadcrumbs>
                <section>
                    <Suspense fallback={<Loader />}>
                        <Outlet />
                    </Suspense>
                </section>
            </Box>
        </Box>
    );
}

// @ts-ignore
export default withStyles(styles)(Layout);
