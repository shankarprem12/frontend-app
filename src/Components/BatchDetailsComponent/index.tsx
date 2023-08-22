import React from "react";
import { useLocation } from "react-router";
import { Box } from "@mui/material";

import Paths from "../../utils/Paths";
import TimeSlotsTool from "../TimeSlotsTool";
import { BatchDetailsArticle } from "./style";

import athletics_icon from "../../Assets/SportsIcons/athletics_icon.svg";
import badminton_icon from "../../Assets/SportsIcons/badminton_icon.svg";
import basketball_icon from "../../Assets/SportsIcons/basketball_icon.svg";
import boxing_icon from "../../Assets/SportsIcons/boxing_icon.svg";
import chess_icon from "../../Assets/SportsIcons/chess_icon.svg";
import cricket_icon from "../../Assets/SportsIcons/cricket_icon.svg";
import football_icon from "../../Assets/SportsIcons/football_icon.svg";
import hockey_icon from "../../Assets/SportsIcons/hockey_icon.svg";
import skating_icon from "../../Assets/SportsIcons/skating_icon.svg";
import swimming_icon from "../../Assets/SportsIcons/swimming_icon.svg";
import taekwondo_icon from "../../Assets/SportsIcons/taekwondo_icon.svg";
import wrestling_icon from "../../Assets/SportsIcons/wrestling_icon.svg";
import yoga_icon from "../../Assets/SportsIcons/yoga_icon.svg";

function BatchDetailsComponent({ batch, children }: any) {
    const { pathname } = useLocation();
    const title = batch?.sport.name.toLowerCase();

    const hideScroll =
        pathname === `${Paths.SPORTS_COACHES}/${Paths.COACH_PROFILE}`;

    const imageData: any = {
        badminton: badminton_icon,
        athletics: athletics_icon,
        cricket: cricket_icon,
        football: football_icon,
        skating: skating_icon,
        wrestling: wrestling_icon,
        taekwondo: taekwondo_icon,
        swimming: swimming_icon,
        chess: chess_icon,
        boxing: boxing_icon,
        hockey: hockey_icon,
        yoga: yoga_icon,
    };

    const image = title === "basket ball" ? basketball_icon : imageData[title];

    return (
        <BatchDetailsArticle hideScroll={hideScroll}>
            <header>
                <img
                    src={image}
                    alt="sport-logo"
                    style={{ width: title === "chess" ? "3rem" : "" }}
                />
                <div>
                    <h3>{batch?.batchName}</h3>
                    <h4>{title}</h4>
                </div>
            </header>

            <div>
                <div>
                    <p>Gender</p>
                    <p>{batch?.gender}</p>
                </div>

                <div>
                    <p>Age Group</p>
                    <p>{`${batch?.minAge}-${batch?.maxAge}`} years</p>
                </div>

                <div className="time-slots-container">
                    <p>Time Slots</p>

                    {/* <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",

                            "@media(max-width:465px)": {
                                gap: "0.25rem",
                            },
                        }}
                    >
                        {Object.keys(batch?.timeSlots)?.map((item: string) => {
                            const isDayEmpty =
                                batch?.timeSlots[item].length === 0;
                            return (
                                <TimeSlotsToolTip
                                    key={item}
                                    title={batch?.timeSlots[item]}
                                >
                                    <TimesPara isDayEmpty={isDayEmpty}>
                                        {item.charAt(0)}
                                    </TimesPara>
                                </TimeSlotsToolTip>
                            );
                        })}
                    </Box> */}
                </div>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr) !important",
                        alignItems: "start !important",
                        gap: "1rem",

                        "@media(max-width:465px)": {
                            // gap: "0.5rem",
                            gridTemplateColumns: "repeat(2, 1fr) !important",
                        },
                    }}
                >
                    {Object.keys(batch?.timeSlots)?.map((item: string) => {
                        const isDayEmpty = batch?.timeSlots[item].length === 0;

                        return (
                            <React.Fragment key={item}>
                                {!isDayEmpty && (
                                    <Box>
                                        <TimeSlotsTool
                                            content={item}
                                            time={batch?.timeSlots[item]}
                                        />
                                    </Box>
                                )}
                            </React.Fragment>
                        );
                    })}
                </Box>

                <Box
                    sx={{
                        marginTop: "2rem",
                        "@media(max-width:465px)": { marginTop: "0.5rem" },
                    }}
                >
                    <p>Venue</p>
                    <p>{batch?.venue.title}</p>
                </Box>

                <div>
                    <p>Batch Strength</p>
                    <p>{batch?.batchStrength}</p>
                </div>
            </div>
            {children}
        </BatchDetailsArticle>
    );
}

export default BatchDetailsComponent;
