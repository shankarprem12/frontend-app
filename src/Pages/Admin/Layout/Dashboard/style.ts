import styled from "styled-components";

export const DashboardSection = styled.section`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    position: relative;

    > div:first-child {
        position: absolute;
        right: 0;
        top: -2rem;
        transform: translateY(-60%);
    }

    div.transaction {
        grid-row: span 2;
    }
`;
