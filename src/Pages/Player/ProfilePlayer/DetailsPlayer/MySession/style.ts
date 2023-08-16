import styled from "styled-components";

export const MySessionSection = styled.section`
    padding: 60px 80px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    position: relative;
    min-height: 60vh;

    div.nothing-to-show {
        position: absolute;
        /* top: 50%; */
        top: 25%;
        left: 50%;
        transform: translate(-50%, 0%);
        width: 80%;

        > div {
            width: 100px;
            height: 100px;

            img {
                width: 2rem;
            }
        }
        /* @media (max-width: 465px) {
            transform: translate(-50%, 50%);
        } */
    }

    @media (max-width: 465px) {
        padding: 2rem;
        grid-template-columns: 1fr 1fr;
    }
`;
