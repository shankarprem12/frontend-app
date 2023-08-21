import { ChangeEvent, KeyboardEvent, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ClickAwayListener } from "@mui/base";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";

import Loader from "../Loader";
import Urls from "../../utils/Urls";
import Paths from "../../utils/Paths";
import { StyledSearchBar } from "./style";
import { SelectorInterface } from "../..";
import { openSnackbarFunction } from "../../global";
import { SearchBarPropsInterface } from "./SearchBar";
import { useSearchUserOrSportMutation } from "../../Redux/Api/api";

function SearchBar({ top, mobileSearch }: SearchBarPropsInterface) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [searchUserOrSport] = useSearchUserOrSportMutation();

    const [show, setShow] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [valueToShow, setValueToShow] = useState<string>("");
    const [searchValue, setSearchValue] = useState<string>("");
    const [searchSportsArray, setSearchSportsArray] = useState<any[]>([]);
    const [searchCoachesArray, setSearchCoachesArray] = useState<any[]>([]);

    const allSports = selector.getUserDetailsSlice.allSports;

    const handleKeyDown = (e: any) => {
        if (!searchValue.trim()) return;

        if (e.key.toLowerCase() === "enter") {
            e.preventDefault();

            const sport: string = allSports.find(
                (item: any) =>
                    item.name.toLowerCase() === searchValue.toLowerCase()
            )?._id;

            const coach = searchCoachesArray.find(
                (item: any) =>
                    item.fullName.toLowerCase() === searchValue.toLowerCase()
            );

            if (sport) {
                navigate(`${Paths.SPORTS_COACHES}?sports=${sport}`);
            } else if (coach) {
                navigate(
                    `${Paths.SPORTS_COACHES}/${Paths.COACH_PROFILE}?coach-id=${coach._id}`
                );
            } else {
                navigate(`${Paths.SPORTS_COACHES}?sports=${searchValue}`);
            }

            setTimeout(() => {
                setSearchSportsArray([]);
                setSearchCoachesArray([]);
            }, 100);
        }
    };

    const handleSearch = async (params: string) => {
        if (params.trim() === "" || !params.length) {
            setShow(false);
            setSearchSportsArray([]);
            setSearchCoachesArray([]);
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
            setSearchCoachesArray(response?.data?.coaches);
            setLoading(false);
        } catch (error: any) {
            console.log(error);
            openSnackbarFunction(
                dispatch,
                "Please enter valid search value",
                "error"
            );
            setLoading(false);
            setSearchValue("");
            setValueToShow("");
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
        setValueToShow(sport.name);
        setShow(false);
        setSearchSportsArray([]);
        setSearchCoachesArray([]);
    };

    const handleCoachesNavigate = (coach: any) => {
        navigate(
            `${Paths.SPORTS_COACHES}/${Paths.COACH_PROFILE}?coach-id=${coach._id}`
        );
        setValueToShow(coach.fullName);
        setShow(false);
        setSearchSportsArray([]);
        setSearchCoachesArray([]);
    };

    const handleClickCloseIcon = () => {
        setSearchValue("");
        setValueToShow("");
        setSearchSportsArray([]);
        setSearchCoachesArray([]);
    };

    // DEBOUNCE FOR SEARCH VALUE
    useEffect(() => {
        setValueToShow(searchValue);
        const deBounceFunc = setTimeout(() => {
            handleSearch(searchValue);
        }, 500);

        return () => clearTimeout(deBounceFunc);
    }, [searchValue]);

    return (
        <StyledSearchBar
            mobileSearch={mobileSearch}
            top={top}
            padding={
                searchValue ? "5px 1.6rem 5px 1.7rem" : "5px 1rem 5px 1.7rem"
            }
        >
            <div>
                <form>
                    <input
                        type="search"
                        placeholder="search for sports & coaches"
                        autoComplete="off"
                        id="search-input-id"
                        value={valueToShow}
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
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            setSearchValue(e.target.value);
                        }}
                        onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                            handleKeyDown(e);
                        }}
                        onClick={() => setShow(true)}
                    />

                    {searchValue && (
                        <button
                            className="close-icon"
                            onClick={handleClickCloseIcon}
                            type="reset"
                        >
                            <CloseIcon sx={{ fontSize: "1.3rem" }} />
                        </button>
                    )}

                    {loading ? <Loader minHeight="15px" /> : null}
                </form>
            </div>

            {searchSportsArray.length || searchCoachesArray.length
                ? show && (
                      <ClickAwayListener onClickAway={handleClickAway}>
                          <ul className="search-dropdown">
                              {searchSportsArray.length ? (
                                  <>
                                      <span className="search-divide-heading">
                                          Sports
                                      </span>

                                      <div>
                                          {searchSportsArray
                                              .slice(0, 4)
                                              .map((sport: any) => {
                                                  return (
                                                      <li
                                                          onClick={() =>
                                                              handleSportNavigate(
                                                                  sport
                                                              )
                                                          }
                                                          key={sport._id}
                                                      >
                                                          {sport.name}
                                                      </li>
                                                  );
                                              })}
                                      </div>
                                  </>
                              ) : null}

                              {searchCoachesArray.length ? (
                                  <span className="search-divide-heading">
                                      Coaches
                                  </span>
                              ) : null}

                              {searchCoachesArray
                                  .slice(0, 4)
                                  .map((coach: any) => {
                                      return (
                                          <li
                                              onClick={() =>
                                                  handleCoachesNavigate(coach)
                                              }
                                              key={coach._id}
                                          >
                                              {coach.fullName}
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
