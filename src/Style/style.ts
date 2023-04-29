import styled from "styled-components";
import { SignUpStyledInterface } from "../Pages/Auth/AuthPhone/AuthPhone";
import BreakPoints from "../utils/MediaBreakPoints";

export const SectionWrapper = styled.section`
    width: var(--card-width);
    background-color: var(--color-third);
    border-radius: 12px;
    margin: auto;

    h2 {
        font-size: 1.5rem;
        font-weight: var(--font600);
    }

    input:not([type="radio"]) {
        width: 100%;
        padding: 0.5rem;
        border-radius: 12px;
        appearance: textfield;
        -moz-appearance: textfield;
        background-color: white;
        border: 1px solid transparent;
    }
`;

export const StyledInputDiv = styled.div<SignUpStyledInterface>`
    input:not([type="radio"]) {
        margin-bottom: 0.5rem;
        appearance: textfield;
        -moz-appearance: textfield;
    }

    input,
    textarea {
        outline: ${({ error }) =>
            error
                ? "1px solid red !important"
                : "1px solid var(--color-input-border) !important"};

        :focus {
            border: ${({ error }) =>
                error
                    ? "1px solid transparent !important"
                    : "1px solid var(--color-primary) !important"};
        }
    }
`;

export const Container = styled.div`
    max-width: 100%;
    margin: auto;

    @media (min-width: ${BreakPoints.MEDIA_SM}) {
        max-width: ${BreakPoints.MEDIA_SM};
    }

    @media (min-width: ${BreakPoints.MEDIA_MD}) {
        max-width: ${BreakPoints.MEDIA_MD};
    }

    @media (min-width: ${BreakPoints.MEDIA_LG}) {
        max-width: ${BreakPoints.MEDIA_LG};
    }

    @media (min-width: ${BreakPoints.MEDIA_XL}) {
        max-width: ${BreakPoints.MEDIA_XL};
    }

    @media (min-width: ${BreakPoints.MEDIA_XXL}) {
        max-width: ${BreakPoints.MEDIA_XXL};
    }
`;
