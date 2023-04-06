import { CardArticle } from "./style";
import ButtonCustom from "../ButtonCustom";
import coach from "../../Assets/coach.webp";

function Card() {
    return (
        <CardArticle>
            <header>
                <img src={coach} alt="coach" />
            </header>
            <footer>
                <h2>Dharmendra</h2>
                <p>Champion in Football & Basketball.</p>
                <ButtonCustom
                    name="View Profile"
                    type="button"
                    disabled={false}
                    padding="8px 0"
                    applyWidth={true}
                    fontSize="14px"
                />
            </footer>
        </CardArticle>
    );
}

export default Card;
