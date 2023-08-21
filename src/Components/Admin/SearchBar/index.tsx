import { ChangeEvent, MouseEvent, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import { IconButton, InputBase, Paper } from "@mui/material";

import AdminTooltip from "../AdminTooltip";
import { borderRadius } from "../../../Pages/Admin/Layout";

function SearchBar({ userRole, searchNameSetterFunc }: any) {
    const [searchValue, setSearchValue] = useState<string>("");

    const searchIconsStyle = {
        p: 0,
        transition: "300ms ease",
        visibility: searchValue.length ? "visible" : "hidden",
        opacity: searchValue.length ? 1 : 0,
    };

    const handleSearchClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        searchNameSetterFunc(searchValue);
    };

    const handleClearValue = () => {
        setSearchValue("");
        searchNameSetterFunc("");
    };

    return (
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
                sx={{
                    ml: 1,
                    flex: 1,
                    // "& input": { textTransform: "capitalize" },
                }}
                placeholder={`Search for ${userRole}`}
                inputProps={{ "aria-label": `Search for ${userRole}` }}
                value={searchValue}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                    setSearchValue(e.target.value);
                }}
            />

            <AdminTooltip title="Clear">
                <IconButton
                    type="button"
                    sx={searchIconsStyle}
                    aria-label="clear-value"
                    onClick={handleClearValue}
                >
                    <CloseIcon />
                </IconButton>
            </AdminTooltip>

            <AdminTooltip title="Search">
                <IconButton
                    type="submit"
                    sx={{
                        ...searchIconsStyle,
                        p: "10px",
                    }}
                    aria-label="search-value"
                    onClick={handleSearchClick}
                >
                    <SearchIcon />
                </IconButton>
            </AdminTooltip>
        </Paper>
    );
}

export default SearchBar;
