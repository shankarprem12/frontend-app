import { SportsChipPropInterface } from "./SportsChip";
import { SportsChipPara } from "./style";

import athletics_icon from "../../Assets/SportsIcons/athletics_icon.svg";
import badminton_icon from "../../Assets/SportsIcons/badminton_icon.svg";
import basketball_icon from "../../Assets/SportsIcons/basketball_icon.svg";
import boxing_icon from "../../Assets/SportsIcons/boxing_icon.svg";
import chess_icon from "../../Assets/SportsIcons/chess_icon.svg";
import cricket_icon from "../../Assets/SportsIcons/cricket_icon.svg";
import football_icon from "../../Assets/SportsIcons/football_icon.svg";
import hockey_icon from "../../Assets/SportsIcons/hockey_icon.svg";
import skating_icon from "../../Assets/SportsIcons/skating_icon.svg";
import swimming_icon from "../../Assets/SportsIcons/swimming_icon.svg";
import taekwondo_icon from "../../Assets/SportsIcons/taekwondo_icon.svg";
import wrestling_icon from "../../Assets/SportsIcons/wrestling_icon.svg";
import yoga_icon from "../../Assets/SportsIcons/yoga_icon.svg";

function SportsChip({ alt, title, borderColor }: SportsChipPropInterface) {
    const imageData: any = {
        badminton: badminton_icon,
        athletics: athletics_icon,
        cricket: cricket_icon,
        football: football_icon,
        skating: skating_icon,
        wrestling: wrestling_icon,
        taekwondo: taekwondo_icon,
        swimming: swimming_icon,
        chess: chess_icon,
        boxing: boxing_icon,
        hockey: hockey_icon,
        yoga: yoga_icon,
    };

    const image = title === "basket ball" ? basketball_icon : imageData[title];

    return (
        <SportsChipPara borderColor={borderColor}>
            {title}{" "}
            <img
                src={image}
                alt={alt}
                style={{ width: title === "chess" ? "13px" : "" }}
            />
        </SportsChipPara>
    );
}

export default SportsChip;
