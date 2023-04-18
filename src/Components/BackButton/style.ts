import styled from "styled-components";

export const BackButtonStyled = styled.button`
    all: unset;
    cursor: pointer;
    text-transform: uppercase;
    margin-bottom: 2rem;
    font-size: 14px;
    font-weight: var(--font500);
    color: var(--color-primary);
    display: flex;

    img {
        margin-right: 8px;
        transition: 200ms ease;
    }
    :hover img {
        transform: translateX(-3px);
    }
`;
