import styled from "styled-components";

export const NothingToShowDiv = styled.div`
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    > div > span img {
        width: 2.5rem;
    }

    h3 {
        font-weight: var(--font500);
        margin-bottom: 6px;
        font-size: 1.5rem;
    }

    h4 {
        font-weight: var(--font500);
        font-size: 1rem;
    }

    @media (max-width: 456px) {
        h3 {
            font-size: 1.3rem;
        }
    }
`;
