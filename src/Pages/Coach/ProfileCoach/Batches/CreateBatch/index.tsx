import { SyntheticEvent } from "react";
import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";

import { BatchDayButtonDivStyled, CreateBatchStyledSection } from "./style";

function CreateBatch() {
    const createBatchFormSubmit = (e: SyntheticEvent<EventTarget>) => {
        e.preventDefault();
    };

    return (
        <CreateBatchStyledSection>
            <header>
                <BackButton />
                <h1>Create Batch</h1>
                <h2>Create Batches with unique time slots.</h2>
            </header>

            <hr />

            <form>
                <div>
                    <label htmlFor="coachBatchName">batch name</label>
                    <input id="coachBatchName" type="text" />
                </div>

                <div className="batch_age_gender">
                    <div>
                        <label htmlFor="coachBatchGender">gender</label>
                        <select id="coachBatchGender">
                            <option value="male">male</option>
                            <option value="female">female</option>
                        </select>
                    </div>
                    <div>
                        <label
                            className="coach_batch_age"
                            htmlFor="coachBatchAge"
                        >
                            age group
                        </label>
                        <select id="coachBatchAge">
                            <option value="10-20">10-20</option>
                            <option value="20-30">20-30</option>
                            <option value="30-40">30-40</option>
                            <option value="40-50">40-50</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor="coachBatchSports">select sports</label>
                    <select id="coachBatchSports">
                        <option value="Athletics">Athletics</option>
                        <option value="Badminton">Badminton</option>
                        <option value="Cricket">Cricket</option>
                        <option value="Hockey">Hockey</option>
                    </select>
                </div>

                <div className="batch_days">
                    <label>select time slots</label>
                    <BatchDayButton day="monday" />
                    <BatchDayButton day="tuesday" />
                    <BatchDayButton day="wednesday" />
                    <BatchDayButton day="thursday" />
                    <BatchDayButton day="friday" />
                    <BatchDayButton day="saturday" />
                    <BatchDayButton day="sunday" />
                </div>

                <div className="batch_venue">
                    <label htmlFor="coachBatchVenue">Venue</label>
                    <input type="text" id="coachBatchVenue" />
                </div>

                <div className="coach_batch_fees">
                    <label>Fees</label>
                    <div>
                        <span>monthly</span>
                        <input type="text" />
                    </div>
                    <div>
                        <span>quarterly</span>
                        <input type="text" />
                    </div>
                    <div>
                        <span>half yearly</span>
                        <input type="text" />
                    </div>
                </div>

                <hr />

                <footer>
                    <button type="button">cancel</button>
                    <ButtonCustom
                        type="submit"
                        name="continue"
                        padding="8px 3rem"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                        onClick={createBatchFormSubmit}
                    />
                </footer>
            </form>
        </CreateBatchStyledSection>
    );
}

export default CreateBatch;

const BatchDayButton = ({ day }: any) => {
    return (
        <BatchDayButtonDivStyled>
            <button type="button">{day}</button>
            <img src={addBatchDays} alt="add" />
        </BatchDayButtonDivStyled>
    );
};
