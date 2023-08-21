import styled from "styled-components";
import userAbout from "../../../../../Assets/userAbout.svg";
import userAward from "../../../../../Assets/userAward.svg";
import userLocations from "../../../../../Assets/userLocations.svg";

export const DetailsSection = styled.section`
    /* padding: 4rem 10rem; */
    padding: 4rem;

    > div {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        /* padding: 0; */

        article {
            position: relative;
            h2 {
                font-weight: var(--font500);
                font-size: 2rem;
                text-transform: capitalize;
            }

            p {
                font-weight: var(--font400);
                font-size: 14px;
                text-transform: capitalize;
            }

            &::before {
                content: "";
                position: absolute;
                height: 40px;
                width: 40px;
                left: -60px;
                top: 2px;
            }

            &:nth-child(1) {
                span {
                    text-transform: capitalize;
                }
                &::before {
                    background: url(${userAbout}) no-repeat center;
                    background-size: contain;
                }
            }
            &:nth-child(2) {
                p {
                    margin-bottom: 5px;
                }
                &::before {
                    background: url(${userAward}) no-repeat center;
                    background-size: contain;
                }
            }
            &:nth-child(3) {
                p {
                    margin-bottom: 5px;
                }
                &::before {
                    background: url(${userLocations}) no-repeat center;
                    background-size: contain;
                }
            }
        }
    }

    @media (max-width: 465px) {
        padding: 2rem 2rem 2rem 4rem;

        > div {
            article {
                h2 {
                    font-size: 1.3rem;
                    /* width: max-content; */
                    margin-bottom: 0.5rem;
                }
                p {
                    font-size: 0.8rem;
                }
                &::before {
                    height: 35px;
                    width: 35px;
                    left: -50px;
                    top: 0.4rem;
                }
            }
        }
    }
`;
