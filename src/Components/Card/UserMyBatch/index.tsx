import { MyBatchesArticle } from "./style";
import footballIcon from "../../../Assets/footballIcon.svg";
import batchLocation from "../../../Assets/batchLocation.svg";
import batchCardBall from "../../../Assets/batchCardBall.svg";
import batchCardPlayer from "../../../Assets/batchCardPlayer.svg";

function UserMyBatch() {
    return (
        <MyBatchesArticle>
            <header>
                <div>
                    <h3>Batch 1</h3>
                    <p>
                        Football <img src={footballIcon} alt="football" />
                    </p>
                </div>
                <p>M</p>
            </header>
            <footer>
                <p>07:00 AM - 08:00 AM</p>
                <div>
                    <span>M</span>
                    <span>W</span>
                    <span>F</span>
                </div>
                <p>
                    <img src={batchLocation} alt="location" />
                    noida stadium
                </p>
            </footer>
            <img src={batchCardPlayer} alt="bg-player" />
            <img src={batchCardBall} alt="bg-ball" />
        </MyBatchesArticle>
    );
}

export default UserMyBatch;
