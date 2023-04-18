import { CreateBatchStyledSection } from "./style";
import BackButton from "../../../../../Components/BackButton";
import ButtonCustom from "../../../../../Components/ButtonCustom";
import addBatchDays from "../../../../../Assets/addBatchDays.svg";

function CreateBatch() {
    const handleCreateBatchFormSubmit = () => {};

    return (
        <CreateBatchStyledSection>
            <BackButton />
            <h1>Create Batch</h1>
            <h2>Create Batches with unique time slots.</h2>
            <hr />

            <form action="">
                <div>
                    <label htmlFor="coachBatchName">batch name</label>
                    <input id="coachBatchName" type="text" />
                </div>

                <div>
                    <div>
                        <label htmlFor="coachBatchGender">gender</label>
                        <select id="coachBatchGender">
                            <option value="male">male</option>
                            <option value="female">female</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="coachBatchAge">age</label>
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

                <div>
                    <label>select time slots</label>
                    <AddBatchDayButton day="monday" />
                    <AddBatchDayButton day="tuesday" />
                    <AddBatchDayButton day="wednesday" />
                    <AddBatchDayButton day="thursday" />
                    <AddBatchDayButton day="friday" />
                    <AddBatchDayButton day="saturday" />
                    <AddBatchDayButton day="sunday" />
                </div>

                <div>
                    <label htmlFor="coachBatchVenue">Venue</label>
                    <input type="text" id="coachBatchVenue" />
                </div>

                <div className="coachBatchFeesContainer">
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

                <div>
                    <button>cancel</button>
                    <ButtonCustom
                        type="submit"
                        name="continue"
                        padding="8px 3rem"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                        onClick={handleCreateBatchFormSubmit}
                    />
                </div>
            </form>
        </CreateBatchStyledSection>
    );
}

export default CreateBatch;

const AddBatchDayButton = ({ day }: any) => {
    return (
        <div>
            <button>{day}</button>
            <img src={addBatchDays} alt="add" />
        </div>
    );
};

/*
    <div>
        <button>monday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>tuesday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>wednesday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>thursday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>friday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>saturday</button>
        <img src={addBatchDays} alt="add" />
    </div>
    <div>
        <button>sunday</button>
        <img src={addBatchDays} alt="add" />
    </div>
 */
