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
        // width: 140px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: absolute;
        top: 110%;
        right: -20%;
        background: black;
        border-radius: 14px;
        overflow: hidden;

        button {
            all: unset;
            color: white;
            font-weight: var(--font400);
            font-size: 14px;
            text-align: center;
            cursor: pointer;
            padding: 8px 10px;
            // width: 70%;
            // margin: auto;

            :nth-child(1) {
                border-bottom: 0.5px solid #6f6f6f;
            }
            &#coach-create-batch-button {
                border-bottom: 0.5px solid #6f6f6f;
            }

            :hover {
                background: #4c4c4c;
            }
        }
    }
`;
