import styled from "styled-components";
import { StyledSelectDevInterface } from "./InputSelectOption";
import selectArrowDown from "../../Assets/selectArrowDown.svg";

export const StyledSelectDiv = styled.div<StyledSelectDevInterface>`
    position: relative;

    select {
        -moz-appearance: none;
        -webkit-appearance: none;
        appearance: none;
        background: white url(${selectArrowDown}) no-repeat calc(100% - 10px)
            60%;
        background-size: 10px 10px;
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
