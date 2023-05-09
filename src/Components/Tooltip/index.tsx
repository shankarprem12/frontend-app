import { Tooltip } from "@mui/material";
import { useState } from "react";
import { TooltipPropInterface } from "./Tooltip";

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
                    sx: {
                        bgcolor: "common.white",
                        color: "black",
                        border: "1px solid var(--mui-tooltip-border)",
                        "& .MuiTooltip-arrow": {
                            color: "common.white",
                            "&:before": {
                                border: "1px solid var(--mui-tooltip-border)",
                            },
                        },
                    },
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
