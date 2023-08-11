import styled from "styled-components";

export const BatchDetailsArticle = styled.article<{ hideScroll: boolean }>`
    width: 100%;
    max-height: ${({ hideScroll }) => (hideScroll ? "" : "85vh")};
    overflow-y: ${({ hideScroll }) => (hideScroll ? "" : "scroll")};
    margin: ${({ hideScroll }) => (hideScroll ? "" : "5px 0")};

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
            width: clamp(3rem, 2.5vw, 4rem);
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
            padding: 1.2rem;

            > div {
                h3 {
                    font-size: clamp(16px, 5.5vw, 1.2rem);
                    font-weight: var(--font600);
                }
                h4 {
                    font-size: clamp(12px, 2.5vw, 1rem);
                }
            }
        }
    }

    > div {
        padding: 1rem 2rem;

        > div {
            display: grid;
            align-items: center;
            grid-template-columns: 1fr 1fr;
            margin-bottom: 1rem;

            p:first-child {
                font-weight: var(--font600);
                font-size: 1rem;
            }

            p:nth-child(2) {
                font-weight: var(--font400);
                font-size: 14px;
                text-align: left;
                text-transform: capitalize;
            }
        }

        @media (max-width: 465px) {
            padding: 1rem 1.2rem 0;

            > div {
                p:first-child {
                    font-size: clamp(13px, 2.5vw, 1rem);
                }
                p:nth-child(2) {
                    font-size: clamp(13px, 2.5vw, 1rem);
                }
            }
            div.time-slots-container {
                display: block;

                > p {
                    margin-bottom: 5px;
                }

                > div {
                    display: flex;
                    justify-content: space-between;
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
            margin-bottom: 1.5rem;
            font-weight: var(--font700);
            font-size: clamp(13px, 2.5vw, 1rem);

            @media (max-width: 465px) {
                padding-left: 0 !important;
            }
        }

        > div {
            display: flex;
            align-items: center;
            justify-content: space-between;

            article {
                border: 1px solid black;
                border-radius: 20px;
                padding: 1.2rem 1rem;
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
            padding: 0 1.2rem 1rem;
            > div {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                flex-wrap: wrap;
                align-items: baseline;
                gap: 1.5rem;
                > article {
                    width: 100%;
                }
            }
        }
    }

    div#player-my-sessions-footer {
        margin-top: -1rem;

        @media (max-width: 465px) {
            margin-top: 0;
        }
    }

    ::-webkit-scrollbar {
        width: 8px;
        /* background: transparent; */
        /* border-radius: 12px; */
    }

    ::-webkit-scrollbar-thumb {
        background: var(--color-batch-text);
        border-radius: 12px;
    }
`;

export const TimesPara = styled.p<{ isDayEmpty: boolean }>`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem !important;
    height: 1.5rem !important;
    min-width: initial !important;
    border-radius: 50%;
    text-transform: uppercase;
    cursor: default;
    transition: 100ms ease;
    font-weight: var(--font400) !important;

    background: ${({ isDayEmpty }) =>
        isDayEmpty ? "white" : "var(--color-primary)"};
    color: ${({ isDayEmpty }) => (isDayEmpty ? "black" : "white")};
    border: 1px solid ${({ isDayEmpty }) => (isDayEmpty ? "black" : "white")};

    &:hover {
        box-shadow: ${({ isDayEmpty }) =>
            isDayEmpty ? "" : "0 0 1px 1px black"};
        transform: ${({ isDayEmpty }) =>
            isDayEmpty ? "scale(1)" : "scale(1.05)"};
    }
`;
