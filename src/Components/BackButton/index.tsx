import { useNavigate } from "react-router";
import { BackButtonStyled } from "./style";
import backArrow from "../../Assets/backArrow.svg";

function BackButton() {
    const navigate = useNavigate();

    return (
        <BackButtonStyled type="button" onClick={() => navigate(-1)}>
            <img src={backArrow} alt="back" />
            <span>back</span>
        </BackButtonStyled>
    );
}

export default BackButton;
