import { Box, Paper, Typography } from "@mui/material";
import { DataTilesPropsInterface } from "./DataTiles";

function DataTiles({ title, icon, value, func }: DataTilesPropsInterface) {
    return (
        <Paper
            sx={{
                width: "100%",
                height: 130,
                padding: 2,
                borderRadius: "12px",
                cursor: "pointer",

                ":hover svg": { color: "var(--admin-mui-primary)" },
            }}
            onClick={func}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Typography
                    sx={{ fontSize: "1.25rem", fontWeight: "var(--font400)" }}
                >
                    {title}
                </Typography>
                {icon}
            </Box>
            <Typography
                sx={{ fontSize: "1.25rem", fontWeight: "var(--font500)" }}
            >
                {value}
            </Typography>
        </Paper>
    );
}

export default DataTiles;
