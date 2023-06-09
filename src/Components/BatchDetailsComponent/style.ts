import styled from "styled-components";

export const BatchDetailsArticle = styled.article`
    header {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 30px;
        gap: 1.5rem;
        text-transform: capitalize;
        border-bottom: 1px solid var(--hr-border);

        img {
            background: var(--color-congrats);
            border-radius: 12px;
            width: 4rem;
            padding: 10px;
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
        padding: 1rem 3rem;
        width: 500px;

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
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: 0rem 2rem 2rem;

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
                cursor: default;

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
                    background-color: var(--color-third);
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
`;
