import styled from "styled-components";
import { SportsChipParaInterface } from "./SportsChip";

export const SportsChipPara = styled.p<SportsChipParaInterface>`
    font-size: 14px;
    text-transform: capitalize;
    display: flex;
    align-items: center;
    gap: 6px;
    width: max-content;
    border: 1.5px solid
        ${({ borderColor }) => (borderColor ? borderColor : "black")};
    border-radius: 10px;
    padding: 4px 12px;

    img {
        width: 2rem;
        filter: invert(100%);
        border-radius: 10px;
    }
`;
