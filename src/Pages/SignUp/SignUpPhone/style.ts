import styled from 'styled-components'
import { SignUpPhoneInterface } from './SignUpPhone'

export const SignUpPhoneSection = styled.section < SignUpPhoneInterface > `
    border-radius: 12px;
    margin: 2rem 0 0;
    padding: 30px 40px;
    transition: 200ms ease all;

    // :hover {
    //     box-shadow: 0 0 10px gray;
    // }

    > form {
        header {
            button {
                all: unset;
                cursor: pointer;
                text-transform: uppercase;
                margin-bottom: 4rem;
                font-size: 14px;
                font-weight: var(--font500);
                color: var(--color-primary);
                display: flex;

                img {
                    margin-right: 8px;
                    transition: 200ms ease;
                }
                :hover img {
                    transform: translateX(-3px);
                }
            }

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

                ::-webkit-outer-spin-button,
                ::-webkit-inner-spin-button {
                    -webkit-appearance: none;
                    margin: 0;
                }
                :focus {
                    border: ${({ error }) =>
                        error
                            ? '1px solid red'
                            : '1px solid var(--color-primary)'};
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

                a:hover {
                    text-decoration: underline;
                }
            }
        }
    }
`
