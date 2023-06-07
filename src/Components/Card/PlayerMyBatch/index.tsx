import { PlayerBatchArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";

function PlayerMyBatch({
    days,
    func,
    venue,
    gender,
    batchName,
    sportName,
    showMoreDetails,
}: PlayerMyBatchPropInterface) {
    return (
        <PlayerBatchArticle showMoreDetails>
            <header>
                <h3 style={{ display: showMoreDetails ? "block" : "none" }}>
                    {batchName}
                </h3>
                <SportsChip alt={sportName} title={sportName} />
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
                <div className="view-details-button-container">
                    <ButtonCustom
                        type="button"
                        name="view details"
                        padding="0"
                        disabled={false}
                        applyWidth={false}
                        fontSize="16px"
                        onClick={() => func()}
                    />
                </div>
            </footer>
        </PlayerBatchArticle>
    );
}

export default PlayerMyBatch;
