import CircularProgress from "@mui/material/CircularProgress";
import { LoaderContainer } from "./style";
import { LoaderPropsInterface } from "./Loader";

function Loader({ minHeight, color }: LoaderPropsInterface) {
    return (
        <LoaderContainer minHeight={minHeight}>
            <CircularProgress color={color} />
        </LoaderContainer>
    );
}

export default Loader;
