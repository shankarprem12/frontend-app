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

        :last-child {
            width: 1.5rem;
            padding: 10px;
            padding-left: 0;
        }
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
        border: 1px solid var(--profile-button-hover);
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: absolute;
        top: 110%;
        right: -20%;
        background: white;
        border-radius: 14px;
        overflow: hidden;

        button {
            all: unset;
            color: black;
            font-weight: var(--font500);
            font-size: 14px;
            text-align: center;
            cursor: pointer;
            padding: 8px 10px;
            border-bottom: 0.5px solid var(--color-batch-text);
            
            &:last-child{
                border-bottom: 0.5px solid transparent;
            }

            :hover {
                background: var(--profile-button-hover);
            }
        }
    }
`;
