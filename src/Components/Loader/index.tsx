import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

function Loader() {
    const loaderStyle = {
        display: "flex",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
    };

    return (
        <Box sx={loaderStyle}>
            <CircularProgress />
        </Box>
    );
}

export default Loader;
