import styled from "styled-components";
import batchesHero from "../../../../Assets/batchesHero.webp";

export const StyledBatchSection = styled.section`
    header {
        height: 60vh;
        padding: 140px 60px 60px;
        background: url(${batchesHero}) center no-repeat black;

        h1 {
            font-size: 3rem;
            color: white;

            span {
                color: var(--color-primary);
            }
        }
    }

    section {
        min-height: 40vh;
        background: var(--color-home-bg);
        padding: 60px;

        a.create_batch_large {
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
    }
`;
