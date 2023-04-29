import styled from "styled-components";

export const CreateBatchStyledSection = styled.section`
    padding: var(--padding-top) 60px 60px;

    header {
        h1 {
            font-size: 2rem;
            font-weight: var(--font500);
        }
        h2 {
            font-size: 1rem;
            font-weight: var(--font400);
            margin-bottom: 2rem;
        }
    }

    hr {
        border: 1px solid var(--color-input-border);
    }

    form {
        padding: 60px;
        display: flex;
        flex-direction: column;
        gap: 30px;
        width: 100%;

        label {
            text-transform: capitalize;
            width: 200px;
            margin-bottom: 0;
            font-size: 18px;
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
        }

        div.batch_sports {
            div {
                display: flex;

                div {
                    display: flex;
                    flex-direction: column;
                    width: 120px;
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
        }

        div.batch_venue {
            div {
                display: flex;

                div {
                    display: flex;
                    flex-direction: column;
                    width: 35%;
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
                        content: "Rs. ";
                        position: absolute;
                        top: 4px;
                        left: 6px;
                        color: black;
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
            }
        }
    }
`;

export const BatchDayDivStyled = styled.div<any>`
    width: max-content;
    display: flex;
    align-items: center;
    gap: 20px;

    > div.days {
        border: 1px solid black;
        width: 120px;
        padding: 5px;
        text-align: center;
        text-transform: capitalize;
        border-radius: 8px;
        font-size: 14px;
        cursor: default;
    }

    img {
        cursor: pointer;
        width: 1.3rem;
    }

    span.right-arrow {
        border: 1px solid var(--color-input-border);
        display: inline-block;
        padding: 0 5px;
    }

    input[type="time"] {
        color: black;
        margin-bottom: 0 !important;
        width: 75px;
        position: relative;
        padding: 4px;

        &::-webkit-calendar-picker-indicator {
            background: none;
            display: none;
        }

        :first-child {
            &::after {
                content: "${({ am }) => am}";
                position: absolute;
                color: black;
                height: 20px;
                width: 20px;
                right: 5px;
                bottom: 4px;
                font-size: 12px;
                pointer-events: all;
            }
        }

        :last-child {
            &::after {
                content: "${({ pm }) => pm}";
                position: absolute;
                color: black;
                height: 20px;
                width: 20px;
                right: 5px;
                bottom: 4px;
                font-size: 12px;
                pointer-events: all;
            }
        }
    }
`;
