import { Typography } from "@mui/material";
import { PlayerBatchArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { shouldDecreaseSize } from "../../../global";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";
import playerMyBatchLocationIcon from "../../../Assets/playerMyBatchLocationIcon.svg";

function PlayerMyBatch({
    days,
    func,
    venue,
    gender,
    batchName,
    sportName,
    userBatchName,
    showMoreDetails,
}: PlayerMyBatchPropInterface) {
    return (
        <PlayerBatchArticle showMoreDetails>
            <header>
                <h3 style={{ display: showMoreDetails ? "block" : "none" }}>
                    {batchName}
                </h3>
                <SportsChip alt={sportName} title={sportName} />
                <Typography
                    style={{
                        display: !showMoreDetails ? "block" : "none",
                    }}
                >
                    {userBatchName}
                </Typography>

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
                <div
                    style={{
                        display: "flex",
                        gap:
                            days.length <= 4 && screen.width > 465
                                ? "1rem"
                                : "3px",
                        flexWrap: days.length <= 4 ? "nowrap" : "wrap",
                    }}
                >
                    {days?.map((item: string) => (
                        <span
                            style={{
                                height: shouldDecreaseSize(days)
                                    ? "1.2rem"
                                    : "",
                                width: shouldDecreaseSize(days) ? "1.2rem" : "",
                            }}
                            key={item}
                        >
                            {item[0]}
                        </span>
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
