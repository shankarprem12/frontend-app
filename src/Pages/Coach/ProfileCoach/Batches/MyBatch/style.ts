import styled from "styled-components";

export const MyBatchDiv = styled.div`
    display: grid;
    /* grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); */
    grid-template-columns: 1fr 1fr 1fr;
    gap: 2rem;
    align-items: center;

    > a.create_batch_large {
        all: unset;
        font-size: 1.3rem;
        font-weight: var(--font400);
        height: 365px;
        color: var(--color-primary);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: white;
        border: 2px solid var(--color-primary);
        border-radius: 20px;
        cursor: pointer;
        transition: 200ms ease all;

        img {
            width: 4rem;
            margin-bottom: 2rem;
        }

        span {
            border: 1.5px solid transparent;
            transition: 100ms ease all;
        }

        :hover > span {
            border-bottom: 1.5px solid var(--color-primary);
        }
    }

    button[type="button"] {
        all: unset;
        background: var(--color-bg-light);
        color: var(--color-primary);
        padding: 0 20px;
        border-radius: 100%;
        font-size: 3rem;
        cursor: pointer;
        transition: 100ms ease;

        :hover {
            box-shadow: 0 0 5px rgba(255, 255, 255, 0.9);
        }
    }
`;
