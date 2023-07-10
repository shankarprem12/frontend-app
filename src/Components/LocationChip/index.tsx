import { LocationChipPropInterface } from "./LocationChip";
import { LocationChipPara } from "./style";

function LocationChip({
    alt,
    image,
    color,
    padding,
    location,
}: LocationChipPropInterface) {
    return (
        <LocationChipPara color={color} padding={padding}>
            <img src={image} alt={alt} />
            <span>{location}</span>
        </LocationChipPara>
    );
}

export default LocationChip;
