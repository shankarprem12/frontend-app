import styled from "styled-components";

export const MyBatchesArticle = styled.article`
    height: 25rem;
    position: relative;
    padding: 1rem 1.5rem 0;
    color: white;
    border-radius: 20px;
    background: var(--color-primary);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    transition: 200ms ease;

    &:hover {
        transform: scale(1.01);
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);
    }

    header {
        display: flex;
        justify-content: space-between;
        z-index: 1;
        /* margin-bottom: 3rem; */

        > div {
            width: 70%;

            h3 {
                font-size: 1.5rem;
                font-weight: var(--font600);
                margin-bottom: 1rem;
                text-transform: capitalize;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;

                @media (max-width: 465px) {
                    font-size: 0.9rem;
                }
            }
        }

        > p:last-child {
            width: 25%;
            height: 2rem;
            font-size: 1rem;
            text-transform: capitalize;
            background: white;
            color: var(--color-primary);
            border: 1px solid white;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;

            @media (max-width: 465px) {
                width: max-content;
                padding: 0 4px;
                height: 1.7rem;
                font-size: 0.7rem;
            }
        }
    }

    footer {
        z-index: 1;

        > p {
            font-size: 16px;
            font-weight: var(--font400);
            margin-bottom: 10px;
        }

        > div.days-div {
            display: flex;
            justify-content: flex-start;
            margin-bottom: 1rem;

            span {
                border: 1.5px solid white;
                border-radius: 50%;
                font-size: 14px;
                width: 2.5rem;
                height: 2.5rem;
                display: flex;
                align-items: center;
                justify-content: center;

                @media (max-width: 465px) {
                    width: 2rem;
                    height: 2rem;
                }
            }
        }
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
        height: 17rem;
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);
        padding: 0.7rem 0.7rem 0px;
    }
`;
