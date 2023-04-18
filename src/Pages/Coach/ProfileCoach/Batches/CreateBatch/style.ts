import styled from "styled-components";

export const CreateBatchStyledSection = styled.section`
    padding: 140px 60px 60px;

    h1 {
        font-size: 2rem;
        font-weight: var(--font500);
    }

    h2 {
        font-size: 1rem;
        font-weight: var(--font400);
        margin-bottom: 2rem;
    }

    hr {
        border: 1px solid var(--color-input-border);
    }

    form {
        padding: 60px;
        border: 1px solid black;
        display: flex;
        flex-direction: column;
        gap: 20px;

        label {
            text-transform: capitalize;
            // border: 1px solid black;
            width: 200px;
        }

        > div {
            // border: 1px solid black;
        }

        > div.coachBatchFeesContainer {
            span {
                display: inline-block;
                width: 200px;
            }
        }
    }
`;
