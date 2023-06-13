import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#1976d2",
            // main: "#0d6efd",
        },
        success: {
            main: "#2e7d32",
        },
    },
    typography: {
        fontFamily: ["Roboto", "sans-serif"].join(","),
    },
});

export default theme;
