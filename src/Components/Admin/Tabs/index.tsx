import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";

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

export default function BasicTabs({ children, setUserRole }: any) {
    const [value, setValue] = useState<number>(0);

    const handleChange = (event: any, newValue: number) => {
        setValue(newValue);
        setUserRole(event.target.id);
    };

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

                {children}
            </Box>
        </TabsContainerDiv>
    );
}
