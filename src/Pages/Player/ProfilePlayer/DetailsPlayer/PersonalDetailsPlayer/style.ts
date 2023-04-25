import styled from "styled-components";

export const PersonalDetailSection = styled.section`
    padding: 3rem 0 5rem;
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    form {
        width: var(--card-width);
        margin-left: 20%;

        > div {
            margin-bottom: 2rem;
        }

        div.radio_button_container {
            display: flex;
            gap: 20px;
            margin-bottom: 16px;
            font-size: 14px;

            div {
                flex-direction: row-reverse;
                gap: 6px;
            }
        }

        div.id_proof_radio {
            display: flex;
            text-transform: capitalize;
            gap: 40px;
            font-size: 14px;

            div {
                flex-direction: row-reverse;
                gap: 6px;
            }
        }

        div.radio_toggle {
            border: 1px solid black;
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

        p._error {
            margin-top: -1.6rem;
            margin-bottom: 1.6rem;
        }
    }
`;

export const RadioButtonDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 3px;

    label {
        font-weight: var(--font400);
        margin-bottom: 0;
    }
`;
