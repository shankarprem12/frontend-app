import CircularProgress from "@mui/material/CircularProgress";
import { LoaderContainer } from "./style";
import { LoaderPropsInterface } from "./Loader";

function Loader({ minHeight, small, color }: LoaderPropsInterface) {
    return (
        <LoaderContainer minHeight={minHeight} small={small}>
            <CircularProgress color={color} />
        </LoaderContainer>
    );
}

export default Loader;
