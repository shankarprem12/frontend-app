import { Box, Paper, Skeleton, Typography } from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import { DataTilesPropsInterface } from "./DataTiles";
import { ContentObjInterface } from "../../../Pages/Admin/Layout/Dashboard/Dashboard";

const revenueTitle = "Total Revenue Generated";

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
                height: "100%",
                // minHeight: 110,
                minHeight: 75,
                padding: 2,
                borderRadius: "12px",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",

                ":hover": { color: "var(--admin-mui-primary)" },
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
                <Box
                    sx={{
                        display: "flex",
                        gap: "2rem",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    {contentArray[0]?.title !== revenueTitle && icon}

                    <Box
                        sx={{
                            display: "flex",
                            flexGrow: "1",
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
                                        gap: "1rem",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontSize:
                                                item?.title === revenueTitle
                                                    ? "1.5rem"
                                                    : "1.1rem",
                                            fontWeight: "var(--font400)",
                                        }}
                                    >
                                        {item.title}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize:
                                                item?.title === revenueTitle
                                                    ? "2.5rem"
                                                    : "1.25rem",
                                            fontWeight: "var(--font500)",
                                        }}
                                    >
                                        {item?.title === revenueTitle && (
                                            <CurrencyRupeeIcon fontSize="large" />
                                        )}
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
