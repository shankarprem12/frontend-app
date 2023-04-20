import styled from "styled-components";
import sportsArrowBlue from "../../Assets/sportsArrowBlue.svg";

export const HomeSection = styled.section<any>`
    > header {
        background: black;
        color: white;
        text-transform: capitalize;
        padding: 140px 60px 60px;
        text-align: center;

        h1 {
            color: var(--color-primary);
            font-size: 3rem;
        }
        p:nth-child(2) {
            font-style: italic;
            font-size: 1rem;
            margin-top: -10px;
            margin-bottom: 1.5rem;
        }
        p:last-child {
            font-weight: var(--font600);
            font-size: 1rem;
        }
    }

    > section {
        padding: 60px;
        place-content: center;
        background-color: var(--color-third);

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

                > img {
                    width: 100%;
                    box-shadow: 0 0 6px rgba(0, 0, 0, 0.25);
                    margin-bottom: 1rem;
                    transition: 200ms ease all;
                }

                div {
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
                    div {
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
                    img {
                        transform: scale(1.03);
                        box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);
                    }
                }
            }
        }
    }
`;
