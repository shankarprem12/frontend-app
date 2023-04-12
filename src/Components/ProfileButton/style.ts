import styled from "styled-components";

export const ProfileIconsContainer = styled.div`
    border: 1px solid white;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    img {
        width: 1rem;
    }

    img#userDp {
        width: 3rem;
        cursor: pointer;
    }

    button {
        position: absolute;
        top: 110%;
        right: 0;
    }
`;
