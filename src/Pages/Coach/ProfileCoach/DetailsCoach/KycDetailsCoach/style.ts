import styled from "styled-components";

export const KycDetailsSection = styled.section`
    padding: 3rem 0 5rem;
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    @media (max-width: 465px) {
        width: 100%;
        float: none;
    }

    form {
        width: var(--card-width);
        margin-left: 17%;

        > div {
            margin-bottom: 2rem;
        }

        div.or_br {
            font-size: 1.3rem;
            text-align: center;
            font-weight: var(--font500);
        }

        div.label_bolder {
            width: 120%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin: 2rem 0 2rem -1rem;

            p {
                width: max-content;
                font-weight: var(--font500);
                font-size: 1.3rem;
            }

            span {
                &.straight_line {
                    display: inline-block;
                    height: 0.5px;
                    background-color: var(--color-input-border);
                    width: 70%;
                }
                &.more_width {
                    width: 80%;
                }
            }

            @media (max-width: 465px) {
                width: 100%;
                p {
                    width: 100px;
                }
            }
        }

        div.bank_details_br {
            margin-top: 4rem;
            @media (max-width: 465px) {
                p {
                    width: 190px;
                }
            }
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
            float: left;
            height: 25px;
        }
        @media (max-width: 465px) {
            width: 80%;
            margin: 0 auto;
        }
    }
`;
