import { SportsChipPropInterface } from "./SportsChip";
import { SportsChipPara } from "./style";

function SportsChip({
    image,
    alt,
    title,
    borderColor,
}: SportsChipPropInterface) {
    return (
        <SportsChipPara borderColor={borderColor}>
            {title} <img src={image} alt={alt} />
        </SportsChipPara>
    );
}

export default SportsChip;
