import CircularProgress from "@mui/material/CircularProgress";
import { LoaderContainer } from "./style";
import { LoaderPropsInterface } from "./Loader";

function Loader({ minHeight, small }: LoaderPropsInterface) {
    return (
        <LoaderContainer minHeight={minHeight} small={small}>
            <CircularProgress />
        </LoaderContainer>
    );
}

export default Loader;
