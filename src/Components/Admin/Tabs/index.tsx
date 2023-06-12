import { SyntheticEvent, ChangeEvent, useState } from "react";
import { Box, Tabs, Tab, TextField, IconButton, Tooltip } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function BasicTabs({
    setUserRole,
    userRole,
    setSearchValue,
    searchValue,
}: any) {
    const [value, setValue] = useState<number>(0);
    const user = userRole === "Players" ? "player" : "coach";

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
        <Box sx={{ width: "100%", mb: 1 }}>
            <Box
                sx={{
                    borderBottom: 1,
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                >
                    <Tab label="Players" />
                    <Tab label="Coaches" />
                </Tabs>
                <TextField
                    id="filled-basic"
                    label={`Search for ${user}`}
                    variant="outlined"
                    sx={{ width: "30%", marginTop: "-15px" }}
                    onChange={handleSearch}
                    InputProps={{
                        endAdornment: searchValue.length ? (
                            <Tooltip title="Search">
                                <IconButton onClick={handleSearchClick}>
                                    <SearchIcon />
                                </IconButton>
                            </Tooltip>
                        ) : null,
                    }}
                />
            </Box>
        </Box>
    );
}
