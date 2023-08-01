import { Box, Paper, Skeleton, Typography } from "@mui/material";

import { DataTilesPropsInterface } from "./DataTiles";
import { ContentObjInterface } from "../../../Pages/Admin/Layout/Dashboard/Dashboard";

const revenueTitle = "Total Revenue generated";

function DataTiles({
    icon,
    func,
    loading,
    contentArray,
}: DataTilesPropsInterface) {
    return (
        <Paper
            sx={{
                width: "100%",
                minHeight: 110,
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
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                    {icon}

                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                            width: "85%",
                        }}
                    >
                        {contentArray.map((item: ContentObjInterface) => {
                            return (
                                <Box
                                    key={item.title}
                                    sx={{
                                        display:
                                            item?.title === revenueTitle
                                                ? "block"
                                                : "flex",
                                        justifyContent: "space-between",
                                        alignItems: "self-start",
                                        gap: "0.5rem",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: "1.1rem",
                                            fontWeight: "var(--font400)",
                                            marginBottom: revenueTitle ? 1 : 0,
                                        }}
                                    >
                                        {item.title}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: "1.25rem",
                                            fontWeight: "var(--font500)",
                                        }}
                                    >
                                        {item.value}
                                    </Typography>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            )}
        </Paper>
    );
}

export default DataTiles;
