import CircularProgress from "@mui/material/CircularProgress";
import { LoaderContainer } from "./style";
import { LoaderPropsInterface } from "./Loader";

function Loader({ minHeight, color, width }: LoaderPropsInterface) {
    return (
        <LoaderContainer minHeight={minHeight} width={width}>
            <CircularProgress color={color} />
        </LoaderContainer>
    );
}

export default Loader;
