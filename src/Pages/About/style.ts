import styled from "styled-components";

export const AboutSection = styled.section`
    padding-top: 80px;

    > section#first-half-content {
        background-color: var(--color-primary);
        padding: 5rem 5rem 0 5rem;

        h1 {
            text-align: center;
            padding-bottom: 2rem;
            color: white;
            font-size: 3rem;
            font-style: italic;
        }

        p {
            text-align: justify;
            font-size: 20px;
            color: white;
        }

        div {
            display: flex;
            float: start;
            position: relative;
            padding-left: 0;

            p {
                width: 45%;
                padding-top: 25rem;
                padding-bottom: 8rem;
            }

            div#center-image {
                width: 60%;
                position: absolute;
                top: 0rem;
                right: 0rem;
                bottom: 0;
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
            }
        }
    }

    > section#second-half-content {
        padding: 5rem;

        > div {
            display: flex;
            align-items: center;
            justify-content: space-between;

            > div {
                width: 30%;
                img {
                    width: 100%;
                }
            }

            p {
                width: 50%;
                text-align: justify;
            }
            span {
                display: block;
                font-weight: bold;
            }
        }
    }
`;
