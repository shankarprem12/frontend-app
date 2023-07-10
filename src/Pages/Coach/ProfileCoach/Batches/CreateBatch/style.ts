import styled from "styled-components";
import rupeeSymbol from "../../../../../Assets/rupeeSymbol.svg";
import { BatchTimeDivStyledInterface } from "./CreateBatch";

export const CreateBatchStyledSection = styled.section`
    padding: var(--padding-top-right-left) 60px;

    header {
        h1 {
            font-size: 2rem;
            font-weight: var(--font500);
        }
        h2 {
            font-size: 1rem;
            font-weight: var(--font400);
            margin-bottom: 2rem;
            @media (max-width: 465px) {
                margin-bottom: 1.5rem;
            }
        }
    }

    hr {
        border: 1px solid var(--color-input-border);
        @media (max-width: 465px) {
            border-width: 0.5px;
        }
    }

    form {
        padding: 60px;
        display: flex;
        flex-direction: column;
        gap: 30px;
        width: 100%;
        @media (max-width: 465px) {
            padding: 1.5rem 0 0;
        }

        label {
            text-transform: capitalize;
            width: 200px;
            margin-bottom: 0;
            font-size: 18px;
            @media (max-width: 465px) {
                width: max-content;
            }
        }

        input {
            border: 1px solid transparent;
            padding: 5px;
            border-radius: 5px;
            text-transform: capitalize;
        }

        select {
            text-transform: capitalize;
            padding: 5px;
            border-radius: 5px;
        }

        > div:first-child {
            display: flex;
            align-items: center;

            div {
                display: flex;
                flex-direction: column;
                justify-content: center;
                width: 35%;
            }

            @media (max-width: 465px) {
                justify-content: space-between;

                div {
                    width: 55%;
                }
            }
        }

        div.batch_age_gender {
            display: flex;
            align-items: center;
            gap: 20%;

            > div {
                display: flex;
                align-items: center;

                select {
                    width: 120px;
                }
            }
            @media (max-width: 465px) {
                flex-direction: column;
                gap: 30px;
                align-items: initial;
                > div {
                    justify-content: space-between;

                    select {
                        width: 190px;
                    }
                }
            }
        }

        div.batch_sports {
            div {
                display: flex;

                div {
                    display: flex;
                    flex-direction: column;
                    width: 120px;
                }
                @media (max-width: 465px) {
                    justify-content: space-between;
                    div {
                        width: 190px;
                    }
                }
            }
        }

        div.batch_days {
            display: flex;
            flex-direction: column;
            gap: 12px;
            label {
                margin-bottom: 6px;
            }

            @media (max-width: 465px) {
                gap: 1.5rem;
            }
        }

        div.batch_venue {
            display: flex;

            @media (max-width: 465px) {
                display: block;
            }

            label {
                min-width: 200px;
            }

            div {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;

                @media (max-width: 465px) {
                    margin-top: 1rem;
                }

                span {
                    border: 1px solid var(--color-input-border);
                    cursor: pointer;
                    font-size: 13px;
                    text-transform: capitalize;
                    padding: 8px 12px;
                    border-radius: 12px;

                    &:hover {
                        border: 1px solid var(--color-primary);
                        color: var(--color-primary);
                    }
                }
            }
        }

        div.coach_batch_fees {
            > label {
                margin-bottom: 12px;
            }

            > div {
                margin-bottom: 12px;
                display: flex;
                align-items: center;

                label {
                    font-size: 14px;
                    font-weight: var(--font400);
                    color: black;
                }

                input {
                    padding-left: 32px;
                    width: 150px;
                }

                div {
                    position: relative;

                    &::before {
                        content: "";
                        background: url(${rupeeSymbol}) no-repeat center;
                        position: absolute;
                        top: 8px;
                        left: 6px;
                        width: 11px;
                        height: 14px;
                    }
                }

                @media (max-width: 465px) {
                    justify-content: space-between;

                    input {
                        width: 190px;
                    }
                }
            }
        }

        footer {
            display: flex;
            justify-content: flex-end;
            gap: 20px;

            button[type="button"] {
                all: unset;
                border: 1px solid black;
                padding: 0 2rem;
                border-radius: 6px;
                cursor: pointer;
                text-transform: capitalize;
            }

            button[type="submit"] {
                width: 100px;
                height: 22px;
                text-transform: uppercase;
                margin: initial;

                .MuiCircularProgress-indeterminate {
                    width: 1.4rem !important;
                    height: 1.4rem !important;
                }
            }
        }
    }
`;

export const BatchDayDivStyled = styled.div`
    width: max-content;
    display: flex;
    gap: 10px;
    width: 100%;

    > div.days {
        border: 1.5px solid black;
        min-width: 135px;
        padding: 5px;
        text-align: center;
        text-transform: capitalize;
        border-radius: 8px;
        font-size: 14px;
        cursor: default;
    }

    > div.time-slots-container {
        max-width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem;

        img {
            cursor: pointer;
            width: 1.3rem;
        }
    }
`;

export const BatchTimeDiv = styled.div<BatchTimeDivStyledInterface>`
    display: flex;
    align-items: center;

    img[alt="delete"] {
        margin-left: 10px;
        margin-right: -10px;
    }

    span.right-arrow {
        border: 1px solid
            ${({ error }) => (error ? "red" : "var(--color-input-border)")};
        display: inline-block;
        padding: 0 5px;
    }

    span#start-time {
        position: relative;

        &::after {
            position: absolute;
            background-color: white;
            color: black;
            height: 20px;
            width: 20px;
            right: 2px;
            bottom: 5px;
            font-size: 12px;
            pointer-events: all;
            content: "${({ am }) => am}";
        }
    }
    span#end-time {
        position: relative;

        &::after {
            position: absolute;
            background-color: white;
            color: black;
            height: 20px;
            width: 20px;
            right: 2px;
            bottom: 5px;
            font-size: 12px;
            pointer-events: all;
            content: "${({ pm }) => pm}";
        }
    }

    input[type="time"] {
        color: black;
        margin-bottom: 0 !important;
        width: 75px;
        padding: 3px;

        &::-webkit-calendar-picker-indicator {
            background: none;
            display: none;
        }
    }

    @-moz-document url-prefix() {
        input[type="time"] {
            width: 85px;
        }
        span#start-time {
            &::after {
                width: 27px;
                height: 95%;
                bottom: 1px;
                display: flex;
                text-align: center;
                align-items: center;
                justify-content: center;
            }
        }
        span#end-time {
            &::after {
                width: 27px;
                height: 95%;
                bottom: 1px;
                display: flex;
                text-align: center;
                align-items: center;
                justify-content: center;
            }
        }
    }
`;
