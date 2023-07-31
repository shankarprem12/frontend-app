import { Box, Paper, Skeleton, Typography } from "@mui/material";
import { DataTilesPropsInterface } from "./DataTiles";

function DataTiles({
    icon,
    func,
    title1,
    title2,
    loading,
    totalValue,
    activeValue,
}: DataTilesPropsInterface) {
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
            {loading ? (
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{ padding: "1rem", borderRadius: "12px" }}
                />
            ) : (
                <>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: "1rem",
                            marginBottom: "1rem",
                        }}
                    >
                        {icon}
                        <Typography
                            sx={{
                                fontSize: "1.25rem",
                                fontWeight: "var(--font400)",
                            }}
                        >
                            {title1}
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: "1.25rem",
                                fontWeight: "var(--font500)",
                                marginLeft: "3rem",
                            }}
                        >
                            {totalValue}
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: "1rem",
                            marginBottom: "1rem",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: "1.20rem",
                                fontWeight: "var(--font400)",
                                paddingLeft: "3.3rem",
                            }}
                        >
                            {title2}
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: "1.25rem",
                                fontWeight: "var(--font500)",
                                marginLeft: "2.8rem",
                            }}
                        >
                            {activeValue}
                        </Typography>
                    </Box>
                </>
            )}
        </Paper>
    );
}

export default DataTiles;
