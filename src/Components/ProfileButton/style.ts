import styled from "styled-components";

export const ProfileIconsContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    width: 115px;

    img {
        width: 1rem;
        cursor: pointer;
    }

    img#userDp {
        width: 3rem;
        border-radius: 100%;
        border: 1px solid transparent;
        transition: 200ms ease;
        margin-right: -8px;

        :hover {
            border: 1px solid white;
        }
    }

    > div {
        flex-direction: column;
        position: absolute;
        top: 110%;
        right: 0;
    }
`;
