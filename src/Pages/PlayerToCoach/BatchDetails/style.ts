import styled from "styled-components";

export const BatchDetailsDiv = styled.div`
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1.5rem;

    > article {
        box-shadow: 0px 4px 40px rgba(0, 0, 0, 0.12);
        border-radius: 24px;

        &:first-child {
            header {
                padding: 30px 40px;
            }
            > div {
                padding: 3rem 2rem 0 4rem;
                width: 100% !important;
                @media (max-width: 465px) {
                    padding: 3rem 2rem 0 2rem;
                }
            }
            footer {
                padding: 2rem 4rem 2rem;

                article {
                    cursor: pointer;
                    width: auto;

                    h6 {
                        background-color: white;
                    }
                }
                @media (max-width: 465px) {
                    padding: 0 2rem 3rem;
                }
            }
        }

        &:last-child {
            padding: 30px 40px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;

            > div {
                header {
                    border-bottom: 1px solid var(--hr-border);

                    h3 {
                        font-weight: var(--font700);
                        font-size: 1.2rem;
                        margin-bottom: 3rem;
                        margin-top: 1rem;
                        text-align: center;
                    }
                }

                > div {
                    padding: 2rem 0;

                    div {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        margin-bottom: 1rem;

                        p {
                            &:first-child {
                                font-weight: var(--font500);
                            }
                            &:last-child {
                                font-weight: var(--font400);
                                font-size: 14px;
                                text-transform: capitalize;
                            }
                        }
                        @media (max-width: 465px) {
                            font-size: 12px;
                            p {
                                &:first-child {
                                    font-size: clamp(12px, 2.5vw, 1rem);
                                }
                                &:last-child {
                                    font-size: clamp(12px, 2.5vw, 1rem);
                                }
                            }
                        }
                    }
                }
            }

            footer {
                display: flex;
                flex-direction: column;

                div.total-payment {
                    border-top: 1px solid var(--hr-border);
                    border-bottom: 1px solid var(--hr-border);
                    padding: 1.5rem 0;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 3rem;

                    p {
                        &:first-child {
                            font-weight: var(--font600);
                        }
                    }
                    @media (max-width: 465px) {
                        font-size: 12px;
                    }
                }

                button {
                    width: -webkit-fill-available;
                    height: 30px;

                    .MuiCircularProgress-indeterminate {
                        width: 1.4rem !important;
                        height: 1.6rem !important;
                    }
                    @media (max-width: 465px) {
                        width: 70%;
                        /* font-size: clamp(10px, 2.5vw, 16px); */
                    }
                }
            }
            @media (max-width: 465px) {
                padding: 2rem 2rem;
                header {
                    h3 {
                        font-size: clamp(16px, 2.5vw, 1.2rem);
                    }
                    div {
                        p {
                            font-size: clamp(12px, 2.5vw, 1.2rem);
                            &:first-child {
                                font-size: clamp(12px, 2.5vw, 1.2rem);
                            }
                        }
                    }
                }
            }
        }
    }

    .active-amount {
        border-color: var(--color-primary) !important;

        h6 {
            background: var(--color-primary) !important;
            color: white !important;
        }

        p {
            color: var(--color-primary) !important;
        }
    }
    @media (max-width: 465px) {
        padding: 0;
        grid-template-columns: 1fr;
    }
`;

export const BatchProgressContainerSpan = styled.span`
    display: inline-block;
    width: 90%;
    padding: 0 4rem;

    @media (max-width: 465px) {
        padding: 0 0 0 2rem;
        margin-bottom: 2rem;
    }

    span {
        font-size: 0.9rem;
    }

    progress {
        border-radius: 10px;
        width: 100%;
        height: 5px;

        ::-webkit-progress-bar {
            background-color: var(--color-congrats);
            border-radius: 10px;
        }
        ::-webkit-progress-value {
            transition: 500ms ease;
            background-color: var(--color-primary);
            border-radius: 10px;
        }
        ::-moz-progress-bar {
            background-color: white;
            border-radius: 10px;
            transition: 500ms ease;
            background-color: var(--color-primary);
        }
    }
`;
