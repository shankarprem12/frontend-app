import { PlayerBatchArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";

import footballIcon from "../../../Assets/footballIcon.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";

function PlayerMyBatch({
    days,
    batch,
    venue,
    gender,
    bgColor,
    batchName,
    sportName,
    setBatchObject,
    showMoreDetails,
    setShowBatchDetails,
}: PlayerMyBatchPropInterface) {
    return (
        <PlayerBatchArticle bgColor={bgColor} showMoreDetails>
            <header>
                <h3 style={{ display: showMoreDetails ? "block" : "none" }}>
                    {batchName}
                </h3>
                <SportsChip
                    image={footballIcon}
                    alt={sportName}
                    title={sportName}
                />
                <LocationChip
                    image={playerMyBatchLocationIcon}
                    alt="location"
                    location={venue}
                    padding="0"
                />
                <p style={{ display: showMoreDetails ? "block" : "none" }}>
                    {gender}
                </p>
            </header>
            <img src={batchCardPlayer} alt="bg-player" />
            <img src={batchCardBall} alt="bg-ball" />
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div
                    style={{
                        display: "flex",
                        gap: days?.length <= 5 ? "1rem" : "3px",
                    }}
                >
                    {days?.map((item: string) => (
                        <span key={item}>{item[0]}</span>
                    ))}
                </div>
                {showMoreDetails ? (
                    <div className="view-details-button-container">
                        <ButtonCustom
                            type="button"
                            name="view details"
                            padding="0"
                            disabled={false}
                            applyWidth={false}
                            fontSize="16px"
                            onClick={() => {
                                setShowBatchDetails(true);
                                setBatchObject(batch);
                            }}
                        />
                    </div>
                ) : null}
            </footer>
        </PlayerBatchArticle>
    );
}

export default PlayerMyBatch;
