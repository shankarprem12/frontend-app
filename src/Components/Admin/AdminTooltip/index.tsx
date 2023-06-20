import { Tooltip } from "@mui/material";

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
