import styled from "styled-components";

export const SportsSection = styled.section`
    padding: 80px 0 0;
    position: relative;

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
            padding: 30px 50px;
            p {
                font-size:clamp(10px, 3vw, 1rem);
                margin-bottom: 2rem;
            }
            h1 {
                font-size:clamp(18px, 5vw, 2rem);
                padding-bottom: 1rem;
            }
            h2 {
                font-size:clamp(12px, 3.8vw, 1rem);
            }
        }
    }

    > section {
        padding: 40px 60px;
        background-color: var(--color-third);
        position: relative;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        column-gap: 1.5rem;
        row-gap: 2rem;
        min-height: 75vh;

        div.nothing-to-show {
            position: absolute;
            top: 45%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        @media (max-width: 456px) {
            padding: 40px 20px;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            column-gap: 1rem;
        }
    }

    div.nothing-to-show {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, 50%);
    }
    @media (max-width: 465px){
        padding: 0px;
    }
`;
