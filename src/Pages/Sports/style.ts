import styled from "styled-components";

export const SportsSection = styled.section`
    padding: 80px 0 0;
    
    > header {
        padding: 30px 60px;

        p {
            font-weight: var(--font400);
            display: flex;
            align-items: center;
            gap: 5px;
            text-transform: capitalize;
            margin-bottom: 1.5rem;

            span {
                cursor: pointer;
                border-bottom: 1.5px solid transparent;
                transition: 200ms ease all;

                :hover {
                    border-bottom: 1.5px solid;
                }
            }

            span:last-child {
                color: var(--color-primary);
            }
        }

        h1 {
            text-transform: capitalize;
            font-size: 2rem;
            font-weight: var(--font700);
        }

        h2 {
            font-size: 1rem;
            font-weight: var(--font500);
        }
    }

    > section {
        padding: 40px 60px;
        background-color: var(--color-third);
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        column-gap: 1.5rem;
        row-gap: 2rem;
    }
`;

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
        }

        h3 {
            margin-bottom: 2px;
            font-weight: var(--font700);
            font-size: 1.2rem;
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
`;
