import styled from "styled-components";

export const PersonalDetailSection = styled.section`
    padding: 3rem 0 5rem;
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    form {
        width: var(--card-width);
        margin-left: 17%;

        > div {
            margin-bottom: 2rem;

            input#fullName {
                text-transform: capitalize;
            }
        }

        div.radio_button_container {
            display: flex;
            gap: 20px;
            margin-bottom: 6px;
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

        div.injury-health-container {
            position: relative;

            span {
                position: absolute;
                top: 140px;
                right: 10px;
                color: var(--color-dull);
                font-size: 14px;
            }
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

        textarea {
            width: 100%;
            resize: none;
            background-color: white;
            border-radius: 12px;
            border: 1px solid transparent;
            padding: 0.5rem;
            position: relative;
        }

        p._error {
            margin-top: -1.6rem;
            margin-bottom: 1.6rem;
        }

        > button:last-child {
            width: 50px;
            height: 25px;
            display: block;
            float: left;
        }

        .MuiCircularProgress-indeterminate {
            width: 1.4rem !important;
            height: 1.4rem !important;
        }

        @media (max-width: 465px) {
            width: 70%;
            margin: 0 auto;

            > button:last-child {
                width: 100px;
            }
        }
    }

    @media (max-width: 465px) {
        width: 100%;
        margin: 0 auto;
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
