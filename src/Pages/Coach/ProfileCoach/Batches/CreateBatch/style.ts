import styled from "styled-components";

export const CreateBatchStyledSection = styled.section`
    padding: 140px 60px 60px;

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
        }

        input {
            border: 0;
            outline: 1px solid var(--color-input-border);
            padding: 5px;
            border-radius: 5px;
            text-transform: capitalize;
        }

        select {
            border: 1px solid var(--color-input-border);
            text-transform: capitalize;
            padding: 5px;
            border-radius: 5px;
        }

        > div:first-child {
            input {
                width: 35%;
            }
        }

        div.batch_venue {
            input {
                width: 35%;
            }
        }

        div.batch_age_gender {
            display: flex;
            align-items: center;
            gap: 18.5%;

            > div {
                display: flex;
                align-items: center;
                justify-content: flex-end;

                label.coach_batch_age {
                    width: 150px;
                }
            }
        }

        div.batch_days {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        div.coach_batch_fees {
            label {
                margin-bottom: 12px;
            }

            div {
                margin-bottom: 12px;
                span {
                    display: inline-block;
                    width: 200px;
                    text-transform: capitalize;
                    font-size: 14px;
                    font-weight: var(--font400);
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

export const BatchDayButtonDivStyled = styled.div`
    width: max-content;
    display: flex;
    align-items: center;
    gap: 10px;

    button {
        all: unset;
        border: 1px solid black;
        width: 120px;
        padding: 5px;
        text-align: center;
        text-transform: capitalize;
        border-radius: 8px;
        cursor: pointer;
        font-size: 14px;
    }

    img {
        cursor: pointer;
        width: 1.3rem;
    }
`;
