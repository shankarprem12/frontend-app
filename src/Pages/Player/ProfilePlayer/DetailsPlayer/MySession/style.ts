import styled from "styled-components";

export const MySessionSection = styled.section`
    padding: 60px 80px;
    display: grid;
    /* grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); */
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;

    @media (max-width: 465px) {
        padding: 40px;
        grid-template-columns: 1fr 1fr;
    }
`;
