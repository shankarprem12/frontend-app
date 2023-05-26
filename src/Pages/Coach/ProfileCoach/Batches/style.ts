import styled from "styled-components";
import batchesHero from "../../../../Assets/batchesHero.webp";

export const StyledBatchSection = styled.section`
    > header {
        height: var(--all-hero-height);
        padding: var(--padding-top-right-left) 0;
        background: url(${batchesHero}) center bottom no-repeat black;
        background-size: cover;

        /* > div {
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
                    background: var(--color-primary);
                }
            }
        } */

        h1 {
            font-size: 3.5rem;
            color: white;
            font-weight: var(--font600);
            margin-top: 1rem;
            text-transform: capitalize;

            span {
                color: var(--color-primary);
            }
        }
    }

    section {
        min-height: 40vh;
        padding: 60px 100px;
        border-top: 2px solid white;
        z-index: 1;
        position: relative;
    }
`;
