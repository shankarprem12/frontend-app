import { useNavigate } from "react-router";

import Paths from "../../utils/Paths";
import tick from "../../Assets/tick.svg";
import { CongratsArticle } from "./style";
import ButtonCustom from "../ButtonCustom";

function Congratulations() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(
            `${Paths.PROFILE + "/" + Paths.BATCHES + "/" + Paths.CREATE_BATCH}`
        );
    };

    return (
        <section>
            <CongratsArticle>
                <header>
                    <div>
                        <span>
                            <img src={tick} alt="congratulations" />
                        </span>
                    </div>
                    <h1>congratulations</h1>
                    <h2>Your batch has been created successfully</h2>
                </header>
                <footer>
                    <ButtonCustom
                        type="button"
                        name="CREATE ANOTHER BATCH"
                        padding="10px 30px"
                        disabled={false}
                        applyWidth={false}
                        fontSize="14px"
                        onClick={handleClick}
                    />
                </footer>
            </CongratsArticle>
        </section>
    );
}

export default Congratulations;
