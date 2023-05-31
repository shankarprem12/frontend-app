import styled from "styled-components";

export const CoachCardArticle = styled.article`
    background-color: white;
    display: grid;
    grid-template-columns: 1fr;
    padding: 1.5rem;
    gap: 1rem;
    border-radius: 12px;
    transition: 200ms ease;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;

    header {
        display: flex;
        flex-direction: column;
        align-items: center;

        div > img {
            margin-bottom: 16px;
            border-radius: 50%;
            height: 10rem;
            width: 10rem;
            object-fit: cover;
        }

        h3 {
            margin-bottom: 2px;
            font-weight: var(--font700);
            font-size: 1.2rem;
            text-transform: capitalize;
            text-align: center;
        }

        p {
            color: var(--color-para);
            font-size: 0.875rem;
            display: flex;
            align-items: center;
            margin-bottom: 12px;
            gap: 6px;
        }

        h4 {
            font-size: 0.875rem;
            font-weight: var(--font400);
            display: flex;
            align-items: center;
            gap: 10px;
        }
    }

    footer {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    :hover {
        transform: scale(1.01);
        box-shadow: 0px 8px 8px rgba(0, 0, 0, 0.2);
    }
    @media (max-width: 465px) {
        header {
            h3 {
                font-size: 12px;
            }
            p,
            h4 {
                font-size: 9px;
            }
            div > img {
                width: 6rem;
                height: 6rem;
                border-radius: 50%;
            }
        }
    }
`;
