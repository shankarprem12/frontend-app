import styled from "styled-components";
import { SignUpStyledInterface } from "../Pages/Auth/AuthPhone/AuthPhone";

export const SectionWrapper = styled.section`
    width: var(--card-width);
    background-color: var(--color-third);
    border-radius: 12px;
    margin: auto;
    @media (max-width: 465px) {
        margin: 2rem;
        width: auto;
    }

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
        outline: none;
        border: ${({ error }) =>
            error
                ? "1px solid red !important"
                : "1px solid var(--color-input-border) !important"};

        :focus {
            border: ${({ error }) =>
                error
                    ? "1px solid red !important"
                    : "1px solid var(--color-primary) !important"};
        }
    }
`;

export const RootMain = styled.main`
    * {
        ::-webkit-scrollbar {
            width: 8px !important;
            background: transparent !important;
            border-radius: 12px !important;
        }

        ::-webkit-scrollbar-thumb {
            background: var(--color-batch-text) !important;
            border-radius: 12px !important;
        }
    }
`;

export const AdminRootDiv = styled.div`
    * {
        font-family: var(--admin-font) !important;
    }
`;

// USED IN ADMIN PANEL TO SHOW DOCUMENTS IMAGES
export const docsImageStyle: any = {
    width: "4rem",
    height: "4rem",
    objectFit: "cover",
    borderRadius: "8px",
    marginTop: "0.5rem",
    border: "1px solid #c7c7c8",
};

export const tooltipCustomStyles = {
    bgcolor: "common.white",
    color: "black",
    border: "1px solid black",
    "& .MuiTooltip-arrow": {
        color: "common.white",
        "&:before": {
            border: "1px solid black",
        },
    },
};
