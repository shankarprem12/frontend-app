import { useDispatch } from "react-redux";

import SportsChip from "../../SportsChip";
import { MyBatchesArticle } from "./style";
import LocationChip from "../../LocationChip";
import ButtonCustom from "../../ButtonCustom";
import { setBatchDetailsModal } from "../../../Redux/Slices/ModalSlice";

import batchLocation from "../../../Assets/batchLocation.svg";

function CoachMyBatch({ batch }: any) {
    const dispatch = useDispatch();
    const gender = batch?.gender;
    const days = Object.keys(batch?.timeSlots);
    const shouldDecreaseSize = screen.width < 465 && days.length >= 5;

    return (
        <MyBatchesArticle id={batch?._id}>
            <header>
                <div>
                    <h3>{batch?.batchName}</h3>
                    <SportsChip
                        alt={batch?.sport.name}
                        title={batch?.sport.name.toLowerCase()}
                        borderColor="white"
                    />
                </div>
                <p>{gender}</p>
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
                    className="days-div"
                >
                    {days.map((day: string) => (
                        <span
                            style={{
                                height: shouldDecreaseSize ? "1.2rem" : "",
                                width: shouldDecreaseSize ? "1.2rem" : "",
                            }}
                            key={day}
                        >
                            {day[0].toUpperCase()}
                        </span>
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
                        onClick={() =>
                            dispatch(
                                setBatchDetailsModal({ show: true, batch })
                            )
                        }
                    />
                </div>
            </footer>
        </MyBatchesArticle>
    );
}

export default CoachMyBatch;
