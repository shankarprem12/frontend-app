import styled from "styled-components";
import homeHero from "../../Assets/homeHero.webp";

export const HomeSection = styled.section<any>`
    > header {
        background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0) 30.44%,
                rgba(0, 0, 0, 0.47) 55.59%,
                #000000 95.4%
            ),
            url(${homeHero});
        background-size: cover;
        background-repeat: no-repeat;
        background-position: center center;
        color: white;
        padding: var(--padding-top) 60px 60px;
        text-align: center;
        height: var(--all-hero-height);

        h1 {
            color: var(--color-primary);
            font-size: 3rem;
            text-transform: capitalize;
        }
        p:nth-child(2) {
            font-style: italic;
            font-size: 1.1rem;
            margin-top: -10px;
            margin-bottom: 1.5rem;
            text-transform: capitalize;
        }
        p:last-child {
            font-weight: var(--font600);
            font-size: 1.1rem;
        }
    }

    > section {
        padding: 60px;
        place-content: center;
        background-color: var(--color-four);

        > div {
            display: grid;
            row-gap: 2rem;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

            article {
                margin: auto;
                width: 90%;
                display: flex;
                align-items: center;
                flex-direction: column;
                cursor: pointer;
                
                > header {
                    width: 100%;
                    background: white;
                    display: flex;
                    justify-content: center;
                    margin-bottom: 1rem;
                    border-radius: 12px;
                    transition: 200ms ease all;

                    img {
                        width: 70%;
                        margin: 1rem auto;
                    }
                }

                footer {
                    display: flex;
                    align-items: center;

                    span {
                        color: black;
                        font-size: 1.5rem;
                        font-weight: var(--font600);
                        text-transform: capitalize;
                        transition: 200ms ease all;
                    }

                    img {
                        margin-left: 7px;
                        width: 1rem;
                        transition: 200ms ease all;
                    }
                }

                :hover {
                    footer {
                        span {
                            color: var(--color-primary);
                        }
                        img {
                            transform: translateX(10px);
                            filter: invert(44%) sepia(97%) saturate(629%)
                                hue-rotate(153deg) brightness(86%)
                                contrast(102%);
                        }
                    }
                    > header {
                        transform: scale(1.03);
                        box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
                    }
                }
            }
        }
    }
`;
