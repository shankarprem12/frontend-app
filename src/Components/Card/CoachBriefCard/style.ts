import styled from "styled-components";

export const CoachCardArticle = styled.article`
    background-color: white;
    display: grid;
    grid-template-columns: 1fr;
    padding: 1.5rem;
    gap: 1rem;
    border-radius: 12px;
    transition: 200ms ease;

    header {
        display: flex;
        flex-direction: column;
        align-items: center;

        > img {
            margin-bottom: 16px;
            border-radius: 100%;
            height: 10rem;
            width: 75%;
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
        transform: scale(1.05);
    }
    @media (max-width:465px){
       header{
        h3{
            font-size: 12px;
        }
        p,h4{
            font-size: 10px;
        }
        >img{
            width: 80%;
        }
       }
    }
`;
