import { ButtonStyled } from "./style";
import { ButtonPropsType } from "./ButtonCustom";

function ButtonCustom({
    name,
    type,
    disabled,
    padding,
    applyWidth,
    fontSize,
}: ButtonPropsType) {
    return (
        <>
            <ButtonStyled
                disabled={disabled}
                type={type}
                padding={padding}
                applyWidth={applyWidth}
                fontSize={fontSize}
            >
                {name}
            </ButtonStyled>
        </>
    );
}

export default ButtonCustom;
