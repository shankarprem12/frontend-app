import styled from 'styled-components'
import homeHero from '../../Assets/homeHero.webp'

export const HomeSection = styled.section`
    > header {
        height: 50vh;
        // background: url(${homeHero}) center center no-repeat;
        background: black;
        color: white;
        text-transform: capitalize;
        padding: 60px;
        display: flex;
        justify-content: flex-start;
        align-items: center;

        div {
            // border: 1px solid white;
            display: inline-block;
            
            h1 {
                color: var(--color-primary);
                font-size: 3rem;
            }
            p {
                font-style: italic;
                font-size: 1.5rem;
            }
        }
    }

    > article {
        transform: translateY(-15%);
        padding: 0 50px;
    }
`
