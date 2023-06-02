import { Box } from "@mui/material";

import { NothingToShowDiv } from "./style";
import { boxDiv, boxSpan } from "../Congratulations/style";
import no_coach_found from "../../Assets/no_coach_found.svg";

function NothingToShow({ children }: any) {
    return (
        <NothingToShowDiv className="nothing-to-show">
            <Box sx={boxDiv}>
                <Box component="span" sx={boxSpan}>
                    <img src={no_coach_found} alt="nothing to show" />
                </Box>
            </Box>
            {children}
        </NothingToShowDiv>
    );
}

export default NothingToShow;
