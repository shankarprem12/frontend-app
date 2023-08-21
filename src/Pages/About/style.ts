import styled from "styled-components";

export const AboutSection = styled.section`
    padding-top: 0;

    > section#first-half-content {
        position: relative;

        header {
            background-color: var(--color-discover-links);
            padding: 2rem 0;
            margin-bottom: 5rem;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1rem;

            > img {
                height: 6rem;
                cursor: pointer;
                transform: translateY(-15%);
            }

            > h1 {
                font-size: 4.5rem;
                display: flex;
                flex-direction: column;
                justify-content: center;
                font-style: italic;

                > img {
                    height: 2.5rem;
                    margin-top: -1rem;
                }
            }

            @media (max-width: 465px) {
                padding: 3rem 2rem 1rem;
                gap: 0.5rem;
                margin-bottom: 3rem;

                > img {
                    height: 3.2rem;
                }

                > h1 {
                    font-size: 2.5rem;

                    > img {
                        height: 1.5rem;
                        margin-top: -0.5rem;
                    }
                }
            }
        }

        p {
            text-align: justify;
            font-size: 1.1rem;
            letter-spacing: 0.5px;
            font-weight: var(--font300);

            @media (max-width: 465px) {
                font-size: 12px;
                padding: 0 2rem 0;
            }
        }

        > div {
            > p {
                margin-bottom: 5rem;
            }
            > div {
                display: grid;
                grid-template-columns: 1fr 1.5fr;

                p {
                    margin-bottom: 32rem;
                    /* margin-top: 4rem; */
                }
            }

            @media (max-width: 465px) {
                p {
                    margin-bottom: 2rem !important;
                    margin-top: 0 !important;
                }
                > div {
                    display: block;
                }
            }
        }

        img[alt="center-image"] {
            width: 45rem;
            position: absolute;
            bottom: 0;
            right: 0;

            @media (max-width: 465px) {
                position: relative;
                width: 100%;
                padding: 0 2rem;
            }

            img {
                width: 100%;
                object-fit: contain;
            }
        }

        img[alt="above-image"] {
            width: 24rem;
            position: absolute;
            bottom: -4rem;
            right: 0;

            @media (max-width: 465px) {
                width: 50%;
                bottom: -2rem;
            }
        }

        img[alt="smoke-image"] {
            width: 100%;
            height: 40rem;
            object-fit: cover;
            position: absolute;
            bottom: 0;
            right: 0;

            @media (max-width: 465px) {
                height: 30rem;
            }
        }
    }

    > section#second-half-content {
        padding: 5rem 5rem 2rem;

        @media (max-width: 465px) {
            padding: 2rem;
        }

        > div > div {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 3rem;

            @media (max-width: 465px) {
                flex-direction: column;

                :nth-child(2) {
                    flex-direction: column-reverse;
                }
            }

            img {
                width: 40%;

                @media (max-width: 465px) {
                    width: 100%;
                    margin-top: 2rem;
                }
            }

            p {
                width: 50%;
                text-align: justify;

                @media (max-width: 465px) {
                    width: 100%;
                    font-size: 12px;
                }
            }

            span {
                display: block;
                font-weight: var(--font600);
                font-size: 1.2rem;
                margin-bottom: 0.5rem;

                @media (max-width: 465px) {
                    margin-bottom: 0;
                    padding-bottom: 1rem;
                }
            }
        }
    }
`;
