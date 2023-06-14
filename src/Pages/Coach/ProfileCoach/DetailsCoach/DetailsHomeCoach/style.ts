import styled from "styled-components";
import userAbout from "../../../../../Assets/userAbout.svg";
import userAward from "../../../../../Assets/userAward.svg";
import userLocations from "../../../../../Assets/userLocations.svg";

export const DetailsSection = styled.section`
    padding: 4rem 10rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

    @media (max-width:465px){
        /* padding: 4rem 2rem 2rem 6rem; */
    }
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
        }

        &::before {
            content: "";
            position: absolute;
            height: 40px;
            width: 40px;
            left: -60px;
            top: 2px;
        }
        @media (max-width:465px){
            h2{
                font-size:clamp(14px, 3.5vw, 2rem)
            }
            p{
                font-size:clamp(8px, 2.5vw, 14px)
            }
            &::before {
            content: "";
            position: absolute;
            height: 15px;
            width: 15px;
            left: -10%;
            /* top: 2px; */
        }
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
    @media (max-width:465px){
        padding: 4rem 3rem;
    }
`;
