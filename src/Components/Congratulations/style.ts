import styled from "styled-components";

export const CongratsArticle = styled.article`
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 550px;
    background-color: var(--color-third);
    border-radius: 12px;
    margin: auto;
    padding: 2.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    position: fixed;

    header {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin-bottom: 2rem;

        h1 {
            font-size: 1.5rem;
            font-weight: var(--font500);
            text-transform: capitalize;
        }

        h2 {
            font-size: 1rem;
            font-weight: var(--font500);
        }

        > div {
            background: var(--color-congrats);
            width: 110px;
            height: 110px;
            border-radius: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 10px;

            span {
                background: white;
                width: 70px;
                height: 70px;
                border-radius: 100%;
                display: flex;
                align-items: center;
                justify-content: center;

                img {
                    width: 35px;
                }
            }
        }
    }
`;
