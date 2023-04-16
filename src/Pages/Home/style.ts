import styled from "styled-components";
import homeHero from "../../Assets/homeHero.webp";
import { CardImageInterface } from "./Home";

export const HomeSection = styled.section`
    > header {
        height: 50vh;
        // background: url(${homeHero}) center center no-repeat;
        background: black;
        color: white;
        text-transform: capitalize;
        padding: 60px;
        display: flex;
        justify-content: flex-start;
        align-items: center;

        div {
            display: inline-block;

            h1 {
                color: var(--color-primary);
                font-size: 3rem;
            }
            p {
                font-style: italic;
                font-size: 1.5rem;
                float: right;
            }
        }
    }

    > article {
        transform: translateY(-15%);
        padding: 0 50px;
    }

    > section {
        padding: 60px;
        display: grid;
        row-gap: 2rem;
        place-content: center;
        background: var(--color-home-bg);
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

        a {
            width: 90%;
            margin: auto;

            > div:nth-child(1) {
                overflow: hidden;
                border-radius: 24px;
                margin-bottom: 1rem;

                > div {
                    transition: 200ms ease all;
                }
            }

            > div:nth-child(2) {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-bottom: 1rem;

                span {
                    color: white;
                    font-size: 1.5rem;
                    font-weight: var(--font300);
                    text-transform: capitalize;
                }

                img {
                    margin-left: 7px;
                    width: 1rem;
                    transition: 200ms ease all;
                }
            }

            :hover div:nth-child(1) > div {
                transform: scale(1.05);
            }

            :hover div:nth-child(2) {
                img {
                    transform: translateX(10px);
                }
            }
        }
    }
`;

export const StyledCardImage = styled.div<CardImageInterface>`
    background-image: ${({ image }) =>
        `linear-gradient(to bottom, #0F0F0F00, #04102C), url(${image})`};
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
    height: 450px;
`;
