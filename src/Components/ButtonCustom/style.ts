import styled from "styled-components";
import { ButtonStyledInterface } from "./ButtonCustom";

export const ButtonStyled = styled.button<ButtonStyledInterface>`
    all: unset;
    background: ${({ disabled }) =>
        disabled ? "var(--color-congrats)" : "var(--color-primary)"};
    padding: ${({ padding }) => padding};
    text-transform: capitalize;
    color: white;
    cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
    border-radius: 6px;
    font-weight: var(--font300);
    font-size: ${({ fontSize }) => fontSize};
    width: ${({ applyWidth }) => (applyWidth ? "100%" : "auto")};
    text-align: center;
    display: ${({ hasImage }) => (hasImage ? "flex" : "")};
    gap: 6px;
    align-items: center;
    width: 100%;
    margin: 0 auto;
    transition: 150ms ease background-color;
    letter-spacing: 0.5px;

    span {
        display: flex;
        align-items: center;
        justify-content: center;

        img {
            width: 0.9rem;
        }
    }

    &:hover {
        background-color: ${({ disabled, name }) =>
            disabled
                ? ""
                : name === "view details"
                ? "#f2fcff"
                : "rgb(0 138 181)"};
    }

    &:active {
        background-color: ${({ disabled, name }) =>
            disabled
                ? ""
                : name === "view details"
                ? "#e6f9ff"
                : "rgb(0 126 164)"};
    }

    &:focus {
        background-color: ${({ disabled, name }) =>
            disabled
                ? ""
                : name === "view details"
                ? "#f2fcff"
                : "rgb(0 138 181)"};
    }
`;
