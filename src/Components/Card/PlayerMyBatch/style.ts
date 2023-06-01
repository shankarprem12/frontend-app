import styled from "styled-components";

export const PlayerBatchArticle = styled.article<any>`
    border-radius: 12px;
    padding: 1rem 1.5rem 0;
    position: relative;
    transition: 200ms ease;
    cursor: default;
    overflow: hidden;
    /* background-color: ${({ bgColor }) => (bgColor ? bgColor : "white")}; */
    background-color: var(--color-primary);

    :hover {
        transform: scale(1.01);
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);
    }

    header {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;

        h3 {
            color: white;
            text-transform: capitalize;
        }

        p {
            &:nth-child(2) {
                /* color: ${({ bgColor }) => (bgColor ? "white" : "black")};
                border: 1.5px solid ${({ bgColor }) =>
                    bgColor ? "white" : "black"}; */
                color: white;
                border: 1.5px solid white;
            }
            &:nth-child(3) {
                /* color: ${({ bgColor }) => (bgColor ? "white" : "black")};
                background: ${({ bgColor }) =>
                    bgColor ? "transparent" : "white"}; */
                color: white;
                background: transparent;
            }
            &:last-child {
                color: white;
                text-transform: capitalize;
            }

            img[alt="football"] {
                /* filter: ${({ bgColor }) =>
                    bgColor ? "" : "invert(100%)"}; */
                width: 1rem;
            }
            img[alt="location"] {
                /* filter: ${({ bgColor }) =>
                    bgColor ? "invert(100%)" : ""}; */
                filter: invert(100%);
                width: 1.1rem;
            }
        }
    }

    > img {
        position: absolute;

        &[alt="bg-player"] {
            top: 10%;
            left: 0;
        }

        &[alt="bg-ball"] {
            top: 25%;
            right: 30px;
        }
    }

    footer {
        > p {
            /* color: ${({ bgColor }) => (bgColor ? "white" : "black")}; */
            color: white;
            font-size: 14px;
            font-weight: var(--font400);
            margin-bottom: 10px;
        }

        > div {
            display: flex;
            justify-content: flex-start;
            width: 100%;
            gap: 1rem;
            margin-bottom: 1rem;

            span {
                width: 2.5rem;
                height: 2.5rem;
                /* border: 1.5px solid ${({ bgColor }) =>
                    bgColor ? "white" : "black"};
                color: ${({ bgColor }) => (bgColor ? "white" : "black")}; */
                border: 1.5px solid white;
                color: white;
                border-radius: 100%;
                font-size: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                text-transform: capitalize;
            }
        }
    }

    div.view-details-button-container {
        margin: 0 0 0 -1.5rem;
        width: calc(100% + 3rem);
    }

    &:hover {
        div.view-details-button-container {
            button {
                visibility: visible;
                opacity: 1;
                transform: translateY(0);
            }
        }
    }

    @media (max-width: 465px) {
        padding: 15px;
        header {
            h3 {
                font-size: 14px;
            }
            p {
                &:nth-child(2) {
                    font-size: 10px;
                }
                &:nth-child(3) {
                    font-size: 10px;
                }
                &:last-child {
                    font-size: 10px;
                }
            }
        }
        footer {
            > p {
                font-size: 10px;
            }
            > div {
                span {
                    width: 1.5rem;
                    height: 1.5rem;
                }
            }
            > button {
                position: relative;
                background: white;
                color: var(--color-primary);
                cursor: pointer;
                z-index: 1;
                width: calc(100% - 3rem);
                height: 1.75rem;
                margin: 1rem auto 0.5rem;
                font-weight: var(--font400);
                font-size: 12px;
            }
        }
    }
`;
