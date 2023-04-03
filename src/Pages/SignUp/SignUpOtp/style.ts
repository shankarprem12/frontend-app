import styled from 'styled-components'

export const SignUpOtpSection = styled.section`
    padding: 8rem 5rem;
    margin-top: 2rem;

    > div {
        display: flex;
        flex-direction: column;
        justify-content: center;

        h2 {
            margin-bottom: 1.3rem;
        }
        p:nth-child(2) {
            font-size: 14px;
        }
        p:nth-child(3) {
            font-size: 14px;
            margin-bottom: 1.3rem;
            font-weight: var(--font600);
        }
        input {
            margin-bottom: 1rem;
        }
        a {
            display: flex;
            width: max-content;
            gap: 8px;
            color: var(--color-primary);
            font-size: 0.8rem;

            img {
                transition: 200ms ease all;
            }

            :hover img {
                transform: translateX(3px);
            }
        }
    }
`
