import { ButtonStyled } from "./style";
import { ButtonPropsInterface } from "./ButtonCustom";
import completeYourProfile from "../../Assets/completeYourProfile.svg";
import TooltipCustom from "../Tooltip";

function ButtonCustom({
    name,
    type,
    padding,
    fontSize,
    disabled,
    applyWidth,
    onClick,
}: ButtonPropsInterface) {
    return (
        <>
            <ButtonStyled
                disabled={disabled}
                type={type}
                padding={padding}
                applyWidth={applyWidth}
                fontSize={fontSize}
                hasImage={name === "complete your profile" ? true : false}
                onClick={onClick}
            >
                {name === "complete your profile" ? (
                    <TooltipCustom
                        title="Your profile is incomplete !"
                        placement="top"
                        children={<img src={completeYourProfile} />}
                    />
                ) : null}
                {name}
            </ButtonStyled>
        </>
    );
}

export default ButtonCustom;
