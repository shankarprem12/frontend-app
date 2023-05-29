import styled from "styled-components";
import homeHero from "../../Assets/homeHero.webp";

export const HomeSection = styled.section`
    > header {
        background: url(${homeHero});
        background-size: cover;
        background-repeat: no-repeat;
        background-position: center;
        color: white;
        padding: var(--padding-top-right-left) 60px;
        text-align: center;
        height: var(--landing-page-banner);
        position: relative;

        p {
            position: absolute;
            bottom: 0;
            left: 0;
            z-index: 3;
            width: 100%;
            background: rgba(212, 212, 212, 0.4);
            backdrop-filter: blur(20px);
            padding: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            cursor: default;

            a {
                display: flex;

                img {
                    width: 1.5rem;
                }
            }
        }
        @media (max-width: 465px) {
            height: 16rem;
            p {
                font-size: 8px;
                a {
                    img {
                        width: 1rem;
                    }
                }
            }
        }
    }

    > section {
        padding: 30px 60px;
        place-content: center;
        // background-color: var(--color-four);
        background-color: white;

        @media (max-width: 465px) {
            padding: 30px 30px;
        }
        > div {
            display: grid;
            row-gap: 2rem;
            // grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            grid-template-columns: repeat(6, 1fr);

            @media (max-width: 465px) {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;
            }

            article {
                margin: auto;
                width: 90%;
                display: flex;
                align-items: center;
                flex-direction: column;
                cursor: pointer;

                > header {
                    border: 1.5px solid var(--color-four);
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
                        font-size: 1rem;
                        font-weight: var(--font600);
                        text-transform: capitalize;
                        transition: 200ms ease all;
                    }
                    @media (max-width: 465px) {
                        span {
                            font-size: 8px;
                        }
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
                        border: 1.5px solid transparent;
                    }
                }
            }
        }
    }
`;
