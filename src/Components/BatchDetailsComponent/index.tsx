import { BatchDetailsArticle } from "./style";

import footballIcon from "../../Assets/footballIcon.svg";
import athletics_icon from "../../Assets/SportsIcons/athletics_icon.svg";
import badminton_icon from "../../Assets/SportsIcons/badminton_icon.svg";
import basketball_icon from "../../Assets/SportsIcons/basketball_icon.svg";
import boxing_icon from "../../Assets/SportsIcons/boxing_icon.svg";
import chess_icon from "../../Assets/SportsIcons/chess_icon.svg";
import cricket_icon from "../../Assets/SportsIcons/cricket_icon.svg";
import hockey_icon from "../../Assets/SportsIcons/hockey_icon.svg";
import skating_icon from "../../Assets/SportsIcons/skating_icon.svg";
import swimming_icon from "../../Assets/SportsIcons/swimming_icon.svg";

import archery_icon from "../../Assets/SportsIcons/archery_icon.svg";
import horse_riding_icon from "../../Assets/SportsIcons/horse_riding_icon.svg";

function BatchDetailsComponent({ batch, children }: any) {
    const title = batch?.sport.name.toLowerCase();
    
    const image =
        title === "badminton"
            ? badminton_icon
            : title === "athletics"
            ? athletics_icon
            : title === "basketball"
            ? basketball_icon
            : title === "cricket"
            ? cricket_icon
            : title === "football"
            ? footballIcon
            : title === "skating"
            ? skating_icon
            : title === "wrestling"
            ? ""
            : title === "taekwondo"
            ? ""
            : title === "swimming"
            ? swimming_icon
            : title === "chess"
            ? chess_icon
            : title === "boxing"
            ? boxing_icon
            : title === "hockey"
            ? hockey_icon
            : "";

    return (
        <BatchDetailsArticle>
            <header>
                <img src={image} alt="sport-logo" />
                <div>
                    <h3>{batch?.batchName}</h3>
                    <h4>{title}</h4>
                </div>
            </header>

            <div>
                <div>
                    <p>Gender</p>
                    <p>{batch?.gender}</p>
                </div>
                <div>
                    <p>Age Group</p>
                    <p>{`${batch?.minAge}-${batch?.maxAge}`}</p>
                </div>
                <div>
                    <p>Time Slot</p>
                    <p>Morning 07:00 AM - 08:00 AM</p>
                </div>
                <div>
                    <p>Venue</p>
                    <p>{batch?.venue.title}</p>
                </div>
                <div>
                    <p>Batch Strength</p>
                    <p>{batch?.batchStrength}</p>
                </div>
            </div>
            {children}
        </BatchDetailsArticle>
    );
}

export default BatchDetailsComponent;
