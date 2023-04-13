import styled from "styled-components";
import { StyledSelectDevInterface } from "./InputSelectOption";

export const StyledSelectDev = styled.div<StyledSelectDevInterface>`
    position: relative;

    img:last-child {
        width: 0.7rem;
        position: absolute;
        right: 10px;
        top: 60%;
        transition: 200ms ease all;
    }

    label {
        margin-bottom: 0.5rem;
        font-weight: var(--font500);
    }

    select {
        -moz-appearance: none;
        -webkit-appearance: none;
        appearance: none;

        width: 100%;
        border-radius: 12px;
        padding: 0.6rem;
        margin-bottom: 0.5rem;
        border: 1px solid transparent;
        outline: ${({ error }) =>
            error ? "1px solid red" : "1px solid var(--color-input-border)"};

        :focus {
            border: ${({ error }) =>
                error
                    ? "1px solid transparent"
                    : "1px solid var(--color-primary)"};
        }
    }
`;
