import styled from "styled-components";

export const MyBatchDiv = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    align-items: center;

    > div.create_batch_large {
        all: unset;
        height: 25rem;
        font-size: 1.3rem;
        font-weight: var(--font400);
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

        @media (max-width: 465px) {
            height: 16.5rem;
            span {
                margin-top: -1.2rem;
                font-size: clamp(12px, 4vw, 1.2rem);
            }
            img {
                width: 2rem;
            }
        }
    }

    @media (max-width: 465px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem;
    }
`;
