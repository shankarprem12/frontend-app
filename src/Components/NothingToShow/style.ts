import styled from "styled-components";

export const NothingToShowDiv = styled.div`
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translate(-50%, -50%);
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
        text-transform: capitalize;
        margin-bottom: 6px;
        font-size: 1.5rem;
    }

    h4 {
        font-weight: var(--font500);
        text-transform: capitalize;
        font-size: 1rem;
    }
`;
