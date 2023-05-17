import styled from "styled-components";

export const KycDetailsSection = styled.section`
    padding: 3rem 0 5rem;
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    form {
        width: var(--card-width);
        margin-left: 17%;
        display: grid;
        grid-template-columns: 1fr;

        > div {
            margin-bottom: 2rem;
        }

        div.radio_button_container {
            display: flex;
            gap: 20px;
            margin-bottom: 10px;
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

        .MuiCircularProgress-indeterminate {
            width: 1.4rem !important;
            height: 1.4rem !important;
        }

        button[type="submit"] {
            text-transform: capitalize;
            width: 100px;
        }
    }
`;
