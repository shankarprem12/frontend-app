import styled from "styled-components";

export const SportsSection = styled.section`
    padding: 80px 0 0;
    position: relative;

    > div.nothing-to-show {
        margin-top: 12rem;
    }

    > header {
        padding: 30px 60px;

        p {
            font-weight: var(--font400);
            display: flex;
            align-items: center;
            gap: 5px;
            text-transform: capitalize;
            margin-bottom: 1.5rem;

            span {
                cursor: pointer;
                border-bottom: 1.5px solid transparent;
                transition: 200ms ease all;

                :hover {
                    border-bottom: 1.5px solid;
                }
                :hover:nth-child(2) {
                    border-bottom: 1.5px solid transparent;
                }
            }

            span:last-child {
                color: var(--color-primary);
            }
        }

        h1 {
            text-transform: capitalize;
            font-size: 2rem;
            font-weight: var(--font700);
        }

        h2 {
            font-size: 1rem;
            font-weight: var(--font500);
        }

        @media (max-width: 465px) {
            padding: 80px 1.5rem 30px;
            p {
                font-size: 1rem;
                margin-bottom: 1rem;
            }
            h1 {
                font-size: 1.8rem;
                margin-bottom: 0.5rem;
            }
            h2 {
                font-size: 1rem;
            }
        }
    }

    > section {
        padding: 40px 60px;
        background-color: var(--color-third);
        position: relative;
        min-height: 90vh;

        > div {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            grid-template-rows: repeat(2, 1fr);
            column-gap: 1.5rem;
            row-gap: 2rem;
            padding: 0;

            div.nothing-to-show {
                position: absolute;
                top: 45%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 90%;
            }
        }

        @media (max-width: 456px) {
            padding: 40px 20px;
            min-height: 75vh;

            > div {
                grid-template-columns: repeat(2, 1fr);
                column-gap: 1rem;
            }
        }
    }

    @media (max-width: 465px) {
        padding: 0px;
    }
`;
