import styled from "styled-components";

export const PlayerBatchArticle = styled.article<any>`
    border-radius: 12px;
    padding: 1rem 1.5rem 0;
    position: relative;
    transition: 200ms ease;
    cursor: default;
    overflow: hidden;
    background-color: var(--color-primary);

    :hover {
        transform: scale(1.01);
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);

        div.view-details-button-container {
            button {
                visibility: visible;
                opacity: 1;
                transform: translateY(0);
            }
        }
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

            @media (max-width: 465px) {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
        }

        p {
            &:nth-child(2) {
                color: white;
                border: 1.5px solid white;
            }

            &:nth-child(3) {
                color: white;
                background: transparent;
                font-size: 1rem;
                margin-bottom: -0.5rem;

                @media (max-width: 465px) {
                    margin-bottom: 0;
                }
            }

            &:nth-child(4) {
                color: white;
                background: transparent;
                font-size: 14px;
            }

            &:last-child {
                color: white;
                text-transform: capitalize;
            }

            img[alt="location"] {
                filter: invert(100%);
                width: 1.1rem;
            }
        }

        @media (max-width: 465px) {
            gap: 0.5rem;
        }
    }

    footer {
        > p {
            color: white;
            font-size: 14px;
            font-weight: var(--font400);
            margin-bottom: 10px;
        }

        > div:nth-child(1) {
            margin-bottom: 1rem;

            span {
                width: 2.5rem;
                height: 2.5rem;
                border: 1.5px solid white;
                color: white;
                border-radius: 50%;
                font-size: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                text-transform: capitalize;
            }
            @media (max-width: 465px) {
                height: 2rem;

                span {
                    width: 2rem;
                    height: 2rem;
                }
            }
        }

        @media (max-width: 465px) {
            div.view-details-button-container {
                button {
                    height: 65%;
                }
            }
        }
    }

    @media (max-width: 465px) {
        padding: 1rem 1rem 0;
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);

        header {
            h3 {
                font-size: clamp(14px, 3.5vw, 1rem);
            }
            p {
                &:nth-child(2) {
                    font-size: clamp(10px, 2.5vw, 1rem);
                }
                &:nth-child(3) {
                    font-size: clamp(10px, 3vw, 1rem);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                &:last-child {
                    font-size: clamp(10px, 3vw, 1rem);
                }
            }
        }
    }
`;
