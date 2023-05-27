import React, { forwardRef, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Slide from "@material-ui/core/Slide";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

import { SelectorInterface } from "../..";
import { closeAlert } from "../../Redux/Slices/SnackbarSlice";

function SnackbarComponent() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const [showSnackbar, setShowSnackbar] = useState<boolean>(false);

    const message = selector.snackbarSlice.message;
    const severity = selector.snackbarSlice.severity;
    const showAlert = selector.snackbarSlice.showAlert;
    const alertMessage = selector.snackbarSlice.message;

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
        dispatch(closeAlert({ message, severity }));
    };

    useEffect(() => {
        if (showAlert) {
            setTimeout(() => {
                setShowSnackbar(true);
            }, 100);
        } else setShowSnackbar(false);
    }, [showAlert]);

    return (
        <Snackbar
            open={showSnackbar}
            onClose={handleClose}
            autoHideDuration={3000}
            TransitionComponent={slideTransition}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
            transitionDuration={{
                enter: 200,
                exit: 200,
            }}
        >
            <Alert
                onClose={handleClose}
                severity={severity}
                sx={{ width: "100%" }}
            >
                {alertMessage}
            </Alert>
        </Snackbar>
    );
}

export default SnackbarComponent;

const slideTransition = (props: any) => {
    return <Slide {...props} direction="down" />;
};
