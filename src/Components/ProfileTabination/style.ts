import styled from "styled-components";

export const ProfileTabinationDiv = styled.div`
    border: 1px solid var(--color-input-border);
    padding: 0 60px 0;

    > div {
        padding: 0;
        display: flex;
        gap: 20px;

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
                font-weight: var(--font500);
            }
        }
    }

    @media (max-width: 465px) {
        padding: 0 30px 0;
    }
`;
