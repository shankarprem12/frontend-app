import styled from 'styled-components'

export const CardArticle = styled.article`
    border-radius: 8px;
    width: 230px;
    overflow: hidden;
    margin: 15px 0;
    transition: 200ms ease all;

    button {
        visibility: hidden;
        opacity: 0;
        transition: 200ms ease all;
    }

    :hover {
        box-shadow: 0 0 15px gray;
    }

    :hover button {
        visibility: visible;
        opacity: 1;
    }

    > header {
        width: 100%;
        background-color: white;

        img {
            width: 100%;
            background: transparent;
        }
    }

    > footer {
        background: var(--color-secondary);
        padding: 15px 12px;
        margin-top: -7px;

        h2 {
            font-weight: var(--font600);
            font-size: 18px;
        }

        p {
            font-weight: var(--font400);
            margin-bottom: 1rem;
            font-size: 13px;
        }
    }
`
