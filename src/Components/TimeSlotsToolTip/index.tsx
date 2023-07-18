import { useState } from "react";
import { ClickAwayListener, Tooltip, Typography } from "@mui/material";

import { tooltipCustomStyles } from "../../Style/style";
import { TimeSlotsToolTipPropsInterface } from "./TimeSlotsToolTip";

function TimeSlotsToolTip({ title, children }: TimeSlotsToolTipPropsInterface) {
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

export default TimeSlotsToolTip;
