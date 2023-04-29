import styled from "styled-components";
import batchesHero from "../../../../Assets/batchesHero.webp";

export const StyledBatchSection = styled.section`
    > header {
        height: 60vh;
        padding: var(--padding-top) 60px 0;
        background: url(${batchesHero}) center no-repeat black;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        > div {
            display: flex;
            z-index: 2;
            margin-bottom: -2px;

            a {
                color: var(--color-dull);
                text-transform: capitalize;
                font-size: 18px;
                border: 2px solid transparent;
                border-bottom: 2px solid white;
                padding: 7px 30px;
                border-top-left-radius: 1.5rem;
                border-top-right-radius: 1.5rem;
                background: var(--color-batch-unactive-link);

                :first-child {
                    margin-right: -12px;
                }

                &.active {
                    z-index: 1;
                    color: white;
                    border: 2px solid white;
                    background: var(--color-home-bg);
                    border-bottom: 2px solid var(--color-home-bg);
                }
            }
        }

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
        border-top: 2px solid white;
        z-index: 1;
        position: relative;
    }
`;
