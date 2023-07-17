import { makeStyles } from "@material-ui/core";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#1976d2",
        },
        success: {
            main: "#2e7d32",
        },
    },
    typography: {
        fontFamily: ["Roboto", "sans-serif"].join(","),
        button: {
            textTransform: "none",
        },
    },
});
export default theme;

export const useStyles: any = makeStyles({
    helperText: {
        fontSize: "10px",
        margin: "3px 0 0 0",
    },
    cell: {
        padding: "10px 16px",
    },
});
