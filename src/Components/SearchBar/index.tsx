import { StyledSearchBar } from "./style";
import searchFilter from "../../Assets/searchFilter.svg";

function SearchBar({ top }: any) {
    return (
        <StyledSearchBar  top={top}>
            <img className="" src={searchFilter} alt="filter" />
            <input type="search" placeholder="search for sports" />
        </StyledSearchBar>
    );
}

export default SearchBar;
