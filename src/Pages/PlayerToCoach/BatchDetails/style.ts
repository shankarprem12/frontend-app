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
                display: flex;
                align-items: center;
                justify-content: flex-start;
                padding: 30px 40px;
                gap: 1.5rem;
                text-transform: capitalize;
                border-bottom: 1px solid var(--hr-border);

                img {
                    background: var(--color-congrats);
                    border-radius: 12px;
                }

                > div {
                    h3 {
                        font-weight: var(--font700);
                        font-size: 1.2rem;
                    }
                    h4 {
                        font-weight: var(--font500);
                        font-size: 1rem;
                    }
                }
                @media (max-width: 465px) {
                    > div {
                        h3 {
                            font-size: 16px;
                        }
                        h4 {
                            font-size: 12px;
                        }
                    }
                }
            }

            > div {
                padding: 3rem 2rem 2rem 4rem;

                div {
                    display: flex;
                    align-items: center;
                    justify-content: flex-start;
                    margin-bottom: 1rem;

                    p:first-child {
                        font-weight: var(--font600);
                        width: 35%;
                        min-width: 140px;
                        font-size: 1rem;
                    }

                    p:nth-child(2) {
                        font-weight: var(--font400);
                        font-size: 14px;
                        text-transform: capitalize;
                    }
                }
                @media (max-width: 465px) {
                    padding: 30px 40px;
                    > div {
                        p:first-child {
                            font-size: 12px;
                        }
                        p:nth-child(2) {
                            font-size: 12px;
                        }
                    }
                }
            }

            footer {
                padding: 2rem 4rem 6rem;
                display: flex;
                flex-direction: column;
                justify-content: center;

                h5 {
                    margin-bottom: 2.5rem;
                    font-weight: var(--font700);
                    font-size: 1rem;
                }

                > div {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    article {
                        border: 1px solid black;
                        border-radius: 20px;
                        padding: 1.2rem 1.5rem;
                        position: relative;
                        width: 30%;
                        text-align: center;
                        cursor: pointer;

                        h6 {
                            font-weight: var(--font400);
                            font-size: 0.8rem;
                            position: absolute;
                            top: 0;
                            left: 50%;
                            transform: translate(-50%, -50%);
                            border: 1px solid;
                            width: max-content;
                            padding: 2px 10px;
                            background: white;
                            border-radius: 6px;
                        }

                        > div {
                            p:first-child {
                                font-size: 1rem;
                                font-weight: var(--font600);
                            }
                        }
                    }
                }
                @media (max-width: 465px) {
                    padding: 30px 40px;
                    > div {
                        display: flex;
                        flex-direction: column;
                        align-items: baseline;
                        gap: 2rem;
                        > article {
                            width: 50%;
                        }
                    }
                }
            }
        }

        &:last-child {
            padding: 30px 40px;

            header {
                h3 {
                    font-weight: var(--font700);
                    font-size: 1.2rem;
                    margin-bottom: 3rem;
                    margin-top: 1rem;
                    text-align: center;
                }
                div {
                    border-top: 1px solid var(--hr-border);
                    border-bottom: 1px solid var(--hr-border);
                    padding: 1.5rem 0;

                    p {
                        &:first-child {
                            color: #999999;
                            margin-bottom: 5px;
                        }
                    }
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
                    }
                }
            }

            > div.total-payment {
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

            footer {
                display: flex;
                button {
                    width: 100%;
                    height: 30px;

                    .MuiCircularProgress-indeterminate {
                        width: 1.4rem !important;
                        height: 1.6rem !important;
                    }
                }
            }
            @media (max-width: 465px) {
                header {
                    h3 {
                        font-size: 16px;
                    }
                    div {
                        p {
                            font-size: 12px;
                            &:first-child {
                                font-size: 12px;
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
        padding: 30px;
        grid-template-columns: 1fr;
    }
`;
