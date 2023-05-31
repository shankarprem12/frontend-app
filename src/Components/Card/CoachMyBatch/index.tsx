import { MyBatchesArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchLocation from "../../../Assets/batchLocation.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";
import ButtonCustom from "../../ButtonCustom";

function CoachMyBatch({ batch }: any) {
    const gender = batch?.gender;
    const days = Object.keys(batch?.timeSlots);

    return (
        <MyBatchesArticle id={batch?._id}>
            <header>
                <div>
                    <h3>{batch?.batchName}</h3>
                    <SportsChip
                        image={footballIcon}
                        alt={batch?.sport.name}
                        title={batch?.sport.name}
                        borderColor="white"
                    />
                </div>
                <p>{gender}</p>
            </header>
            <img src={batchCardPlayer} alt="bg-player" />
            <img src={batchCardBall} alt="bg-ball" />
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div
                    style={{
                        display: "flex",
                        gap: days.length <= 5 ? "1rem" : "3px",
                    }}
                    className="days-div"
                >
                    {days.map((day: string) => (
                        <span key={day}>{day[0].toUpperCase()}</span>
                    ))}
                </div>
                <LocationChip
                    image={batchLocation}
                    alt="location"
                    location={batch?.venue.title}
                    padding="5px 10px"
                    color="var(--color-primary)"
                />
                <div className="view-details-button-container">
                    <ButtonCustom
                        type="button"
                        name="view details"
                        padding="0"
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={() => ""}
                    />
                </div>
            </footer>
        </MyBatchesArticle>
    );
}

export default CoachMyBatch;
