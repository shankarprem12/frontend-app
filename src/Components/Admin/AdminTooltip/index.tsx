import { IconButton, Tooltip } from "@mui/material";
import React from "react";

function AdminTooltip({ title, children }: any) {
    return (
        <Tooltip
            title={title}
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
