import styled from "styled-components";

export const ProfileTabinationDiv = styled.div`
    border: 1px solid var(--color-input-border);
    display: flex;
    padding: 0 60px 0;
    gap: 20px;

    a {
        text-transform: capitalize;
        color: var(--color-dark-dull);
        padding: 20px 10px 10px;

        &.active {
            border-bottom: 1.5px solid black;
            color: black;
        }
    }
`;
