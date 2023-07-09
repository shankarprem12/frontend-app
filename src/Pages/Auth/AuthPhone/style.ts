import styled from "styled-components";
import { SignUpStyledInterface } from "./AuthPhone";

export const SignUpPhoneDiv = styled.div<SignUpStyledInterface>`
    border-radius: 12px;
    margin: 110px 0 50px;
    padding: 30px 40px;
    transition: 200ms ease all;
    @media (max-width: 465px) {
        margin: 100px 0 50px;
        padding: 30px 50px;
    }

    h1 {
        font-size: 1.6rem;
        font-weight: var(--font600);
    }

    > form {
        padding-top: 1rem;

        header {
            h2 {
                margin-bottom: 1rem;
            }

            input {
                width: 100%;
                padding: 0.75rem;
                margin-bottom: 0.5rem;
                border-radius: 12px;
                appearance: textfield;
                -moz-appearance: textfield;
                border: ${({ error }) =>
                    error
                        ? "1px solid red !important"
                        : "1px solid transparent"};

                :focus {
                    border: ${({ error }) =>
                        error
                            ? "1px solid red"
                            : "1px solid var(--color-primary)"};
                }
            }

            p {
                font-size: 0.75rem;
                font-weight: var(--font400);
                margin-bottom: 4rem;

                &.invalid_form_error {
                    margin-bottom: 1.2rem;
                    margin-top: 6px;
                }
            }
        }

        footer {
            display: grid;
            grid-template-columns: 1fr;
            text-align: center;

            button {
                text-transform: uppercase;
                margin-bottom: 0.8rem;
                width: calc(100% - 20px);
            }

            p:nth-child(2) {
                font-size: 0.75rem;
                font-weight: var(--font400);
                margin-bottom: 6px;

                span {
                    cursor: pointer;
                    color: var(--color-primary);
                    text-transform: capitalize;

                    :active {
                        color: red;
                    }
                    :hover {
                        text-decoration: underline;
                    }
                }
            }

            p:last-child {
                font-size: 9.5px;
                font-weight: var(--font300);
                width: calc(100% + 80px);
                margin-left: -40px;
                
                a {
                    color: var(--color-primary);
                    font-weight: var(--font400);
                    font-size: 10px;

                    :hover {
                        text-decoration: underline;
                    }
                }
            }
        }
    }
    @media (max-width: 465px) {
        h1 {
            font-size: clamp(18px, 2.5vw, 1.6rem);
        }
        form {
            padding-top: 1rem;

            header {
                h2 {
                    font-size: clamp(14px, 2.5vw, 1.5rem);
                }
            }
            footer {
                gap: 1rem;
                button {
                    /* width: 232px; */
                    width: 90%;
                    padding: 0.75rem;
                }
                p:nth-child(2) {
                    font-size: 10px;
                }
                p:last-child {
                    font-size: 6px;
                }
            }
        }
    }
`;
