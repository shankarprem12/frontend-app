import { Typography } from "@mui/material";
import { PlayerBatchArticle } from "./style";
import SportsChip from "../../SportsChip";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { PlayerMyBatchPropInterface } from "./PlayerMyBatch";
import { getDaysWithNonEmptyArray, shouldDecreaseSize } from "../../../global";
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
    const allDays = getDaysWithNonEmptyArray(days);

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
                        textTransform: "capitalize",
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
                            allDays?.length <= 4 && screen.width > 465
                                ? "1rem"
                                : "3px",
                        flexWrap: allDays?.length <= 4 ? "nowrap" : "wrap",
                    }}
                >
                    {allDays?.map((item: string) => (
                        <span
                            style={{
                                height: shouldDecreaseSize(allDays)
                                    ? "1.2rem"
                                    : "",
                                width: shouldDecreaseSize(allDays)
                                    ? "1.2rem"
                                    : "",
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
