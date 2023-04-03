import { ButtonPropsType } from "./ButtonCustom";
import { ButtonStyled } from "./style";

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
