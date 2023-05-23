import styled from "styled-components";

export const MyBatchesArticle = styled.article`
    height: 370px;
    position: relative;
    padding: 1rem 1.5rem;
    color: white;
    border-radius: 20px;
    background: var(--color-primary);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;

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

        h3 {
            font-size: 1.5rem;
            font-weight: var(--font600);
            margin-bottom: 5px;
            text-transform: capitalize;
        }

        > p:last-child {
            background: white;
            color: var(--color-primary);
            width: 2.5rem;
            height: 2.5rem;
            border-radius: 100%;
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

        > div {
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
`;

