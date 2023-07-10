import styled from "styled-components";
import { LocationChipParaStyledInterface } from "./LocationChip";

export const LocationChipPara = styled.p<LocationChipParaStyledInterface>`
    text-transform: capitalize;
    background: white;
    color: ${({ color }) => (color ? color : "black")};
    display: flex;
    align-items: center;
    gap: 5px;
    padding: ${({ padding }) => padding};
    border-radius: 12px;

    span {
        width: max-content;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    img {
        width: 1rem;
    }
`;
