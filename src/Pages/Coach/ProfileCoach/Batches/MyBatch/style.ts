import styled from "styled-components";

export const MyBatchDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 3rem;

    > a.create_batch_large {
        all: unset;
        color: white;
        width: max-content;
        padding: 1rem 2rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.5rem;
        background: var(--color-bg-light);
        border: 1px solid white;
        border-radius: 12px;
        box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.5);
        cursor: pointer;
        transition: 200ms ease all;

        :hover {
            box-shadow: 0 0 0 rgba(0, 0, 0, 0.5);
        }

        img {
            width: 2rem;
        }
    }

    button[type="button"] {
        all: unset;
        background: var(--color-bg-light);
        color: var(--color-batch-text);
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
