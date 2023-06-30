import { Tooltip } from "@mui/material";
import { AdminTooltipInterface } from "./AdminTooltip";

function AdminTooltip({
    title,
    children,
    placement,
    shouldOpen,
}: AdminTooltipInterface) {
    return (
        <Tooltip
            title={title}
            placement={placement}
            open={shouldOpen}
            componentsProps={{
                tooltip: {
                    sx: {
                        fontFamily: "Roboto, sans-serif !important",
                    },
                },
            }}
        >
            {children}
        </Tooltip>
    );
}

export default AdminTooltip;
