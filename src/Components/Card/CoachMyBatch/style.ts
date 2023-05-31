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

    > img {
        position: absolute;
        top: 0;
        left: 0;
        width: 180px;

        &[alt="bg-ball"] {
            width: 70px;
            left: 70%;
            top: 30%;
        }
    }

    header {
        display: flex;
        justify-content: space-between;
        z-index: 1;
        margin-bottom: 4rem;

        > div {
            width: 70%;

            h3 {
                font-size: 1.5rem;
                font-weight: var(--font600);
                margin-bottom: 5px;
                text-transform: capitalize;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
            }
        }

        > p:last-child {
            width: 25%;
            height: 2rem;
            font-size: 16px;
            text-transform: capitalize;
            background: transparent;
            color: white;
            border: 1px solid white;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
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
                border-radius: 100%;
                font-size: 14px;
                width: 2.5rem;
                height: 2.5rem;
                display: flex;
                align-items: center;
                justify-content: center;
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
`;
