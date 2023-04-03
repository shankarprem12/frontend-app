import styled from 'styled-components'
import homeHero from '../../Assets/homeHero.webp'

export const HomeSection = styled.section`
    > header {
        height: 50vh;
        background: url(${homeHero});
        background-repeat: no-repeat;
        background-position: center center;
    }

    > article {
        transform: translateY(-15%);
        padding: 0 50px;
    }
`
