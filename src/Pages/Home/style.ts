import styled from "styled-components";
import hero from "../../Assets/hero.webp";

export const HomeSection = styled.section<any>`
    > header {
        height: 22rem;
        z-index: ${({ value }) => (value ? 10 : 0)};
        position: sticky;
        top: 0;

        div#banner-image-div {
            background: url(${hero}) center
                ${({ value }) => (value ? "-26px" : "top")} no-repeat;
            transition: 200ms ease background-position;
            width: 100%;
            height: ${({ value }) => (value ? "18rem" : "100%")};
            background-size: cover;
        }
    }

    div#discover-links-container {
        width: 100%;
        background: var(--color-discover-links);
        color: white;
        z-index: 15;
        position: sticky;
        top: 16rem;

        > div {
            padding: 0;

            > div {
                display: flex;
                align-items: center;
                justify-content: space-between;
                width: 80%;
                margin: auto;

                > img {
                    width: 1.5px;
                }

                a {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    padding: 1rem 3rem;

                    img {
                        width: 1.5rem;
                        transition: 150ms ease-in;
                    }

                    :hover img {
                        transform: translateX(10px);
                    }
                }
            }
        }
    }

    section {
        padding: 30px 60px;
        background-color: white;
        position: relative;
        z-index: 5;

        > div {
            display: grid;
            row-gap: 2rem;
            grid-template-columns: repeat(6, 1fr);
            padding: 0;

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

                    img {
                        margin-left: 7px;
                        width: 1rem;
                        transition: 200ms ease-in all;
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

    > footer {
    }

    @media (max-width: 465px) {
        > header {
            height: 12.7rem;
            z-index: 10;

            div#banner-image-div {
                background: url(${hero}) center top no-repeat;
                transition: 200ms ease background-position;
                background-size: cover;
                height: 100%;
            }
        }

        div#discover-links-container {
            top: 12.68rem;

            > div > div {
                width: 100%;
                a {
                    font-size: clamp(10px, 2.5vw, 1rem);
                    padding: 1rem 0.5rem;
                    gap: 0.2rem;
                    
                    img {
                        width: 0.8rem;
                    }
                }
                > img {
                    display: none;
                }
            }
        }

        section {
            padding: 1.5rem;
            > div {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;

                article {
                    footer {
                        span {
                            font-size: clamp(8px, 3.5vw, 1rem);
                        }
                    }
                }
            }
        }
    }
`;
