import styled from "styled-components";
import userAbout from "../../../../../Assets/userAbout.svg";
import userAward from "../../../../../Assets/userAward.svg";

export const DetailsSection = styled.section`
    padding: 4rem 10rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

   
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
    }
    @media (max-width: 465px){
        padding:4rem 6rem;
        article {
        h2 {
            font-size: 14px;
            line-height: 3em;
        }
        p{
            font-size: 8px;
        }
    }
    }

    article::before {
        content: "";
        position: absolute;
        height: 40px;
        width: 40px;
        left: -60px;
        top: 2px;
    }

    article:nth-child(1) {
        span {
            text-transform: capitalize;
        }
        &::before {
            background: url(${userAbout}) no-repeat center;
        }
    }
    /* article:nth-child(2)::before {
        background: url(${userAward}) no-repeat center;
    }
    article:nth-child(3)::before {
        background: url(${userAbout}) no-repeat center;
    } */
`;
