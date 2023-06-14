import styled from "styled-components";

export const ProfileTabinationDiv = styled.div`
    border: 1px solid var(--color-input-border);
    display: flex;
    padding: 0 60px 0;
    gap: 20px;

    @media (max-width: 465px) {
        padding: 0 30px 0;
    }
    p {
        font-size: 1rem;
        text-transform: capitalize;
        color: var(--color-dark-dull);
        padding: 20px 10px 10px;
        cursor: pointer;

        &.active {
            border-bottom: 1.5px solid black;
            color: black;
        }

        @media (max-width: 465px) {
            font-weight: 600;
            font-size:clamp(12px, 3.5vw, 1rem);
        }
    }
`;
