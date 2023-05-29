import { Box } from "@mui/material";

import { NothingToShowDiv } from "./style";
import { boxDiv, boxSpan } from "../Congratulations/style";
import no_coach_found from "../../Assets/no_coach_found.svg";

function NothingToShow({ sport }: { sport: string }) {
    return (
        <NothingToShowDiv className="nothing-to-show">
            <Box sx={boxDiv}>
                <Box component="span" sx={boxSpan}>
                    <img src={no_coach_found} alt="nothing to show" />
                </Box>
            </Box>
            <h3>
                No coaches found for <span>{sport}</span>
            </h3>
            <h4>
                No results for <span>{sport}</span>
            </h4>
        </NothingToShowDiv>
    );
}

export default NothingToShow;
