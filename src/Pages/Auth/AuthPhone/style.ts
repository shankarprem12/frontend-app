import styled from "styled-components";
import { SignUpStyledInterface } from "./AuthPhone";

export const SignUpPhoneDiv = styled.div<SignUpStyledInterface>`
    border-radius: 12px;
    margin: 2rem 0 0;
    padding: 30px 40px;
    transition: 200ms ease all;

    div#recaptcha-container {
        display: none;
    }

    > form {
        padding-top: 3rem;

        header {
            // button {
            //     all: unset;
            //     cursor: pointer;
            //     text-transform: uppercase;
            //     margin-bottom: 4rem;
            //     font-size: 14px;
            //     font-weight: var(--font500);
            //     color: var(--color-primary);
            //     display: flex;

            //     img {
            //         margin-right: 8px;
            //         transition: 200ms ease;
            //     }
            //     :hover img {
            //         transform: translateX(-3px);
            //     }
            // }

            h2 {
                margin-bottom: 1rem;
            }

            input {
                width: 100%;
                padding: 0.75rem;
                margin-bottom: 0.5rem;
                border-radius: 12px;
                -moz-appearance: textfield;
                border: 1px solid transparent;
                outline: 0;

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
            }
            p {
                font-size: 0.75rem;
                font-weight: var(--font400);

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
        }
    }
`;
