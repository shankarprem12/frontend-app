import styled from "styled-components";
import { ButtonStyledInterface } from "./ButtonCustom";

export const ButtonStyled = styled.button<ButtonStyledInterface>`
    all: unset;
    background: var(--color-primary);
    padding: ${({ padding }) => padding};
    text-transform: capitalize;
    color: white;
    cursor: pointer;
    border-radius: 6px;
    font-weight: var(--font300);
    font-size: ${({ fontSize }) => fontSize};
    width: ${({ applyWidth }) => (applyWidth ? "100%" : "auto")};
    text-align: center;
    display: ${({ hasImage }) => (hasImage ? "flex" : "")};

    img {
        width: 0.9rem;
        margin-right: 5px;
    }
`;
