import styled from "styled-components";

export const AboutSection = styled.section`
    padding-top: 80px;
    @media (max-width: 465px) {
        padding-top: 0;
    }

    > section#first-half-content {
        background-color: var(--color-primary);
        padding: 5rem 5rem 0 5rem;
        @media (max-width: 465px) {
            padding: 4rem 2rem 0rem;
            font-size: 12px;
        }

        h1 {
            text-align: center;
            padding-bottom: 2rem;
            color: white;
            font-size: 3rem;
            font-style: italic;
            @media (max-width: 465px) {
                font-size: 2.4rem;
                padding-top: 1rem;
            }
        }

        p {
            text-align: justify;
            font-size: 20px;
            color: white;
            @media (max-width: 465px) {
                font-size: 12px;
            }
        }

        div {
            display: flex;
            float: start;
            position: relative;
            padding-left: 0;
            @media (max-width: 465px) {
                flex-direction: column;
            }

            p {
                width: 45%;
                padding: 25rem 0 8rem 0;

                @media (max-width: 465px) {
                    width: 100%;
                    padding: 2rem 0 4rem 0;
                }
            }

            div#center-image {
                width: 60%;
                position: absolute;
                top: 0rem;
                right: 0rem;
                bottom: 0;
                @media (max-width: 465px) {
                    position: relative;
                    width: 100%;
                }
                img {
                    width: 100%;
                    object-fit: contain;
                }
            }

            div#above-image {
                position: absolute;
                bottom: -4rem;
                right: -5rem;
                /* height: 27rem; */
                width: 24rem;
                @media (max-width: 465px) {
                    width: 50%;
                    right: -2rem;
                    bottom: -2rem;
                }
            }
        }
    }

    > section#second-half-content {
        padding: 5rem;
        @media (max-width: 465px) {
            padding: 2rem;
        }

        > div {
            display: flex;
            align-items: center;
            justify-content: space-between;
            @media (max-width: 465px) {
                flex-direction: column;
                :nth-child(2) {
                    flex-direction: column-reverse;
                }
            }

            > div {
                width: 30%;
                @media (max-width: 465px) {
                    width: 100%;
                    padding: 3rem 0;
                }
                img {
                    width: 100%;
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
                font-weight: bold;
                @media (max-width: 465px) {
                    padding-bottom: 1rem;
                }
            }
        }
    }
`;
