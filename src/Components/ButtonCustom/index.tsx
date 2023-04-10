import { ButtonStyled } from "./style";
import { ButtonPropsInterface } from "./ButtonCustom";

function ButtonCustom({
    name,
    type,
    disabled,
    padding,
    applyWidth,
    fontSize,
}: ButtonPropsInterface) {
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
