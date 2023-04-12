import CircularProgress from "@mui/material/CircularProgress";
import { LoaderContainer } from "./style";

function Loader() {
    return (
        <LoaderContainer>
            <CircularProgress />
        </LoaderContainer>
    );
}

export default Loader;
