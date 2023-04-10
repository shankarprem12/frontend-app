import { StyledSearchBar } from "./style";
import searchFilter from "../../Assets/searchFilter.svg";

function SearchBar() {
    return (
        <StyledSearchBar>
            <input type="search" placeholder="search for sports" />
            <img src={searchFilter} alt="filter" />
        </StyledSearchBar>
    );
}

export default SearchBar;
