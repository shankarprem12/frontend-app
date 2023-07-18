import { Tooltip } from "@mui/material";
import { useState } from "react";
import { TooltipPropInterface } from "./Tooltip";
import { tooltipCustomStyles } from "../../Style/style";

function TooltipCustom({ title, children, placement }: TooltipPropInterface) {
    const [openTooltip, setOpenTooltip] = useState<boolean>(false);

    return (
        <Tooltip
            arrow
            title={title}
            open={openTooltip}
            placement={placement}
            onClose={() => setOpenTooltip(false)}
            componentsProps={{
                tooltip: {
                    sx: tooltipCustomStyles,
                },
            }}
        >
            <span
                onMouseEnter={() => setOpenTooltip(true)}
                onMouseLeave={() => setOpenTooltip(false)}
                onClick={() => setOpenTooltip(false)}
            >
                {children}
            </span>
        </Tooltip>
    );
}

export default TooltipCustom;
