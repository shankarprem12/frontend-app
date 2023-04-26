import styled from "styled-components";

export const PlayerBatchArticle = styled.article`
    border-radius: 12px;
    padding: 1rem 1.5rem;
    position: relative;
    box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.1);
    transition: 200ms ease all;
    cursor: default;
    overflow: hidden;

    :hover {
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);
    }

    header {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 1rem;
        margin-bottom: 2rem;

        p {
            img[alt="football"] {
                filter: invert(100%);
                width: 1rem;
            }
            img[alt="location"] {
                width: 1.1rem;
            }
        }
    }

    footer {
        > p {
            font-size: 14px;
            font-weight: var(--font400);
            margin-bottom: 10px;
        }

        > div {
            display: flex;
            justify-content: space-between;
            width: 50%;
            gap: 1rem;
            margin-bottom: 1rem;

            span {
                padding: 6px 10px;
                border: 1.5px solid black;
                border-radius: 100%;
                font-size: 14px;

                :last-child {
                    padding: 6px 13px;
                }
            }
        }

        img {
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
    }
`;
