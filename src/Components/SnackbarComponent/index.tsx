import React, { forwardRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { closeAlert } from "../../Redux/Slices/SnackbarSlice";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import Slide from "@mui/material/Slide";
import { SelectorInterface } from "../..";

function SnackbarComponent() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const openAlert = selector.snackbarSlice.showAlert;
    const alertMessage = selector.snackbarSlice.message;
    const severity = selector.snackbarSlice.severity;

    const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
        props,
        ref
    ) {
        return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
    });

    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: string
    ) => {
        if (reason === "clickaway") return;
        dispatch(closeAlert(false));
    };

    return (
        <Snackbar
            open={openAlert}
            autoHideDuration={3000}
            anchorOrigin={{ vertical: "top", horizontal: "right" }}
            onClose={handleClose}
            TransitionComponent={(props) => (
                <Slide {...props} direction="down" />
            )}
        >
            <Alert
                onClose={handleClose}
                severity={severity as any}
                sx={{ width: "100%" }}
            >
                {alertMessage}
            </Alert>
        </Snackbar>
    );
}

export default SnackbarComponent;
