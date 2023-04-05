import styled from 'styled-components'
import { SignUpPhoneInterface } from '../Pages/SignUp/SignUpPhone/SignUpPhone'

export const SectionWrapper = styled.div`
    width: var(--card-width);
    background-color: var(--color-third);
    border-radius: 12px;
    margin: auto;

    h2 {
        font-size: 1.5rem;
        font-weight: var(--font600);
    }
`

export const StyledInputDiv = styled.div < SignUpPhoneInterface > `
    > input {
        outline: ${({ error }) =>
            error ? '1px solid red' : '1px solid var(--color-input-border)'};

            :focus {
                border: ${({ error }) =>
                    error
                        ? '1px solid transparent'
                        : '1px solid var(--color-primary)'};
            }
        };
    }
`
