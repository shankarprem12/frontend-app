import styled from "styled-components";

export const WelcomeSection = styled.section`
    width: 100%;
    padding-top: 35px;
    padding-bottom: 35px;

    header {
        text-align: center;

        h2 {
            font-size: 2rem;
            font-weight: var(--font700);
            margin: 3rem 0 0.5rem;
        }
        h3 {
            font-size: 1rem;
            font-weight: var(--font400);
            margin: 0 0 2rem;
        }
        @media (max-width: 465px) {
            h2 {
                margin: 6rem 0 2rem;
                font-size: 24px;
            }
            h3 {
                font-size: 12px;
                font-weight: 400;
            }
        }
    }

    section {
        padding: 2rem 2rem;
        display: grid;
        grid-template-columns: 1fr;

        > section {
            padding: 2rem;
            @media (max-width: 465px) {
                padding: 0;
                margin: 2rem 1rem 1rem;
            }
        }

        div {
            display: grid;
            grid-template-columns: 1fr 1fr;
            margin-bottom: 3rem;
            gap: 1rem;

            button {
                all: unset;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                font-size: 14px;
                cursor: pointer;

                img {
                    margin-bottom: 1rem;
                    transition: 200ms ease all;
                    background: white;
                    border-radius: 100%;

                    &[alt="coach"] {
                        padding:1rem;
                        width: 6rem;
                    }
                    &[alt="player"] {
                        width: 6rem;
                        padding: 1rem;
                    }
                }

                :hover img {
                    filter: drop-shadow(0 0 5px var(--color-welcome));
                }

                span {
                    border-bottom: 1.5px solid transparent;
                    transition: 200ms ease all;
                }
            }
        }
    }

    p.have_an_account {
        font-size: 0.75rem;
        font-weight: var(--font400);
        text-align: center;
        margin-top: -20px;

        span {
            cursor: pointer;
            color: var(--color-primary);
            text-transform: capitalize;

            :active {
                color: red;
            }
            :hover {
                text-decoration: underline;
            }
        }
    }
`;
