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
