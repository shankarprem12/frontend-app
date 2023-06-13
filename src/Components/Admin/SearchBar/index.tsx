import { ChangeEvent, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { IconButton, InputBase, Paper } from "@mui/material";

import UserRoles from "../../../utils/UserRoles";
import { borderRadius } from "../../../Pages/Admin/Layout";

function SearchBar({ userRole }: any) {
    const [searchValue, setSearchValue] = useState<string>("");

    const user = userRole === "Players" ? UserRoles.PLAYER : UserRoles.COACH;

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };

    const handleSearchClick = () => {
        console.log(searchValue);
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
                    visibility: searchValue.length ? "visible" : "hidden",
                    opacity: searchValue.length ? 1 : 0,
                }}
                aria-label="search"
                onClick={handleSearchClick}
            >
                <SearchIcon />
            </IconButton>
        </Paper>
    );
}

export default SearchBar;
