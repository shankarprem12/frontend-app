import { ChangeEvent, useState } from "react";
import { useNavigate } from "react-router";
import { ClickAwayListener } from "@mui/base";

import Loader from "../Loader";
import Urls from "../../utils/Urls";
import Paths from "../../utils/Paths";
import { StyledSearchBar } from "./style";
import { useSearchUserOrSportMutation } from "../../Redux/Api/api";

function SearchBar({ top }: any) {
    const navigate = useNavigate();
    const [searchUserOrSport] = useSearchUserOrSportMutation();

    const [show, setShow] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [searchValue, setSearchValue] = useState<string>("");
    const [searchSportsArray, setSearchSportsArray] = useState<any[]>([]);

    const handleSearch = async (params: string) => {
        setSearchValue(params);
        if (params.trim() === "" || !params.length) {
            setShow(false);
            setSearchSportsArray([]);
            return;
        }
        setShow(true);
        setLoading(true);

        const reqObject = {
            url: `${Urls.SEARCH_VALUE}?q=${params}`,
        };
        try {
            const response = await searchUserOrSport(reqObject).unwrap();
            setSearchSportsArray(response?.data?.sports);
            setLoading(false);
        } catch (error: any) {
            console.log(error);
        }
    };

    const handleClickAway = (e: any) => {
        if (e.target.id === "search-input-id") {
            return;
        }
        setShow(false);
    };

    const handleSportNavigate = (sport: any) => {
        navigate(`${Paths.SPORTS_COACHES}?sports=${sport._id}`);
        setSearchValue(sport.name);
        setShow(false);
        setSearchSportsArray([]);
    };

    return (
        <StyledSearchBar top={top}>
            <div>
                {/* <img className="" src={searchFilter} alt="filter" /> */}
                <input
                    type="search"
                    placeholder="search for sports"
                    autoComplete="off"
                    id="search-input-id"
                    value={searchValue}
                    style={{
                        borderBottom:
                            searchSportsArray.length && show
                                ? "1px solid white"
                                : `1px solid ${top ? "white" : "#979797"}`,
                        borderBottomLeftRadius:
                            searchSportsArray.length && show ? 0 : "8px",
                        borderBottomRightRadius:
                            searchSportsArray.length && show ? 0 : "8px",
                    }}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        handleSearch(e.target.value)
                    }
                    onClick={() => setShow(true)}
                />
                {loading ? <Loader minHeight="15px" /> : null}
            </div>

            {searchSportsArray.length
                ? show && (
                      <ClickAwayListener onClickAway={handleClickAway}>
                          <ul className="search-dropdown">
                              {searchSportsArray.map((sport: any) => {
                                  return (
                                      <li
                                          onClick={() =>
                                              handleSportNavigate(sport)
                                          }
                                          key={sport._id}
                                      >
                                          {sport.name}
                                      </li>
                                  );
                              })}
                          </ul>
                      </ClickAwayListener>
                  )
                : null}
        </StyledSearchBar>
    );
}

export default SearchBar;
