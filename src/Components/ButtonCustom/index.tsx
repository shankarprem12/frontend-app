import { ButtonStyled } from "./style";
import { ButtonPropsInterface } from "./ButtonCustom";
import completeYourProfile from "../../Assets/completeYourProfile.svg";
import TooltipCustom from "../Tooltip";
import Loader from "../Loader";

function ButtonCustom({
    name,
    type,
    padding,
    fontSize,
    disabled,
    isLoading,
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
                name={name}
            >
                {name === "complete your profile" ? (
                    <TooltipCustom
                        title="Profile is incomplete !"
                        placement="top"
                        children={<img src={completeYourProfile} />}
                    />
                ) : null}
                {isLoading ? <Loader color="inherit" minHeight="20px" /> : name}
            </ButtonStyled>
        </>
    );
}

export default ButtonCustom;
