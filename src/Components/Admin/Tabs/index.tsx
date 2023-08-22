import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Box, Tabs, Tab } from "@mui/material";

import SearchBar from "../SearchBar";
import { TabsContainerDiv } from "./style";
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

export default function BasicTabs({ searchNameSetterFunc }: any) {
    const [value, setValue] = useState<number>(0);
    const [searchParams, setSearchParams] = useSearchParams();

    const userRole = searchParams.get("role");

    const handleChange = (event: any, newValue: number) => {
        const role = event.target.id.split("-")[0];
        setValue(newValue);
        searchParams.set("role", role);
        searchParams.set("page", "1");
        setSearchParams(searchParams);
    };

    useEffect(() => {
        if (userRole === "player") setValue(0);
        else if (userRole === "coach") setValue(1);
        else setValue(0);
    }, [searchParams]);

    return (
        <TabsContainerDiv>
            <Box
                sx={{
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
                        id="player-tab"
                    />
                    <Tab label="Coaches" sx={userTabsStyle} id="coach-tab" />
                </Tabs>
                <SearchBar
                    userRole={userRole || ""}
                    searchNameSetterFunc={searchNameSetterFunc}
                />
            </Box>
        </TabsContainerDiv>
    );
}
