import { useState } from "react";
import { Box, Tooltip, ClickAwayListener, Typography } from "@mui/material";

import { tooltipCustomStyles } from "../../Style/style";
import { BatchDetailsArticle, TimesPara } from "./style";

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

function BatchDetailsComponent({ batch, children }: any) {
    const title = batch?.sport.name.toLowerCase();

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
    };

    const image = title === "basket ball" ? basketball_icon : imageData[title];

    // THESE TIME SLOTS ARE STATIC FOR NOW, WILL COME FROM API
    const batchTimeSlots: any = {
        monday: ["5:00 PM - 5:10 PM", "6:00 PM - 6:10 PM", "7:00 PM - 7:10 PM"],
        tuesday: ["5:00 PM - 5:10 PM", "6:00 PM - 6:10 PM"],
        wednesday: [],
        thursday: [
            "5:00 PM - 5:10 PM",
            "6:00 PM - 6:10 PM",
            "7:00 PM - 7:10 PM",
        ],
        friday: [],
        saturday: ["5:00 PM - 5:10 PM"],
        sunday: ["5:00 PM - 5:10 PM", "6:00 PM - 6:10 PM"],
    };

    return (
        <BatchDetailsArticle>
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
                    <p>{`${batch?.minAge}-${batch?.maxAge}`}</p>
                </div>

                <div className="time-slots-days">
                    <p>Time Slot</p>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: "0.5rem",

                            "@media(max-width:465px)": {
                                gap: "0.25rem",
                            },
                        }}
                    >
                        {Object.keys(batchTimeSlots)?.map((item: string) => {
                            const isDayEmpty =
                                batchTimeSlots[item].length === 0;
                            return (
                                <TimeSlotsToolTip
                                    key={item}
                                    title={batchTimeSlots[item]}
                                >
                                    <TimesPara
                                        isDayEmpty={isDayEmpty}
                                        isTimeSlotEmpty
                                    >
                                        {item.charAt(0)}
                                    </TimesPara>
                                </TimeSlotsToolTip>
                            );
                        })}
                    </Box>
                </div>

                <div>
                    <p>Venue</p>
                    <p>{batch?.venue.title}</p>
                </div>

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

function TimeSlotsToolTip({
    title,
    children,
}: {
    title: string[];
    children: JSX.Element;
}) {
    const isMobileScreen = screen.width < 465;
    const [open, setOpen] = useState(false);

    const handleTooltipClose = () => setOpen(false);
    const handleTooltipOpen = () => setOpen(true);

    const handleButtonClick = () => {
        if (!isMobileScreen) return;

        if (open) {
            setOpen(false);
        } else {
            setOpen(true);
        }
    };

    return title.length ? (
        <ClickAwayListener onClickAway={handleTooltipClose}>
            <div>
                <Tooltip
                    arrow
                    open={open}
                    title={
                        <table>
                            <tbody>
                                {title.map((item: string, index: number) => (
                                    <tr key={index}>
                                        {item.split(",").map((item, i) => (
                                            <td key={i}>
                                                <Typography
                                                    sx={{
                                                        fontSize: "1rem",
                                                        fontWeight:
                                                            "var(--font400)",
                                                    }}
                                                >
                                                    {item}
                                                </Typography>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    }
                    componentsProps={{
                        tooltip: {
                            sx: tooltipCustomStyles,
                        },
                    }}
                >
                    <span
                        onMouseEnter={handleTooltipOpen}
                        onMouseLeave={handleTooltipClose}
                        onClick={handleButtonClick}
                    >
                        {children}
                    </span>
                </Tooltip>
            </div>
        </ClickAwayListener>
    ) : (
        <span>{children}</span>
    );
}
