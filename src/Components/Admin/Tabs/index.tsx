import { SyntheticEvent, ChangeEvent, useState } from "react";
import { Box, Tabs, Tab, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { Paper, InputBase } from "@mui/material";

import { TabsContainerDiv } from "./style";
import UserRoles from "../../../utils/UserRoles";
import { borderRadius } from "../../../Pages/Admin/Layout";

export const userTabsStyle = {
    borderRadius,
    minHeight: "40px",
    padding: "0 16px",
    transition: "300ms ease",

    "&:hover": {
        backgroundColor: "rgba(17, 25, 39, 0.04)",
    },
};

export default function BasicTabs({
    userRole,
    setUserRole,
    searchValue,
    setSearchValue,
}: any) {
    const [value, setValue] = useState<number>(0);
    const user = userRole === "Players" ? UserRoles.PLAYER : UserRoles.COACH;

    const handleChange = (event: SyntheticEvent, newValue: number) => {
        setValue(newValue);
        // @ts-ignore
        setUserRole(event.target.textContent);
    };

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };

    const handleSearchClick = () => {
        console.log(searchValue);
    };

    return (
        <TabsContainerDiv>
            <Box
                sx={{
                    // borderBottom: 1,
                    // borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="user switch tabs"
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                    }}
                >
                    <Tab
                        label="Players"
                        sx={{ ...userTabsStyle, marginRight: "10px" }}
                    />
                    <Tab label="Coaches" sx={userTabsStyle} />
                </Tabs>
                <Paper
                    component="form"
                    elevation={1}
                    sx={{
                        p: "2px 4px",
                        display: "flex",
                        alignItems: "center",
                        width: "30%",
                        marginTop: "-15px",
                        borderRadius,
                    }}
                >
                    <InputBase
                        sx={{ ml: 1, flex: 1 }}
                        placeholder={`Search for ${user}`}
                        inputProps={{ "aria-label": `Search for ${user}` }}
                        onChange={handleSearch}
                    />
                    <IconButton
                        type="button"
                        sx={{
                            p: "10px",
                            transition: "300ms ease",
                            visibility: searchValue.length
                                ? "visible"
                                : "hidden",
                            opacity: searchValue.length ? 1 : 0,
                        }}
                        aria-label="search"
                        onClick={handleSearchClick}
                    >
                        <SearchIcon />
                    </IconButton>
                </Paper>
            </Box>
        </TabsContainerDiv>
    );
}
