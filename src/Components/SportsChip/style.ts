import styled from "styled-components";
import { SportsChipParaInterface } from "./SportsChip";

export const SportsChipPara = styled.p<SportsChipParaInterface>`
    font-size: 14px;
    text-transform: capitalize;
    display: flex;
    align-items: center;
    gap: 8px;
    width: max-content;
    border: 1.5px solid
        ${({ borderColor }) => (borderColor ? borderColor : "black")};
    border-radius: 10px;
    padding: 4px 10px 4px 12px;

    img {
        width: 1.2rem;
    }

    @media (max-width: 465px) {
        font-size: 0.7rem;
    }
`;
