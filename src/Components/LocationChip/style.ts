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
    width: max-content;

    span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        font-size: 1rem;
    }

    img {
        width: 1rem;
    }

    @media (max-width: 465px) {
        width: auto;

        span {
            font-size: clamp(8px, 3vw, 1rem);
        }
    }
`;
