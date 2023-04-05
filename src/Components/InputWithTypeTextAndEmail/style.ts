import styled from 'styled-components'
import { SignUpPhoneInterface } from '../../Pages/SignUp/SignUpPhone/SignUpPhone'

export const StyledInputDiv = styled.div < SignUpPhoneInterface > `
    > input {
        outline: ${({ error }) =>
            error ? '1px solid red' : '1px solid var(--color-input-border)'};

            :focus {
                border: ${({ error }) =>
                    error ? '1px solid transparent' : '1px solid var(--color-primary)'};
            }
        };
    }
`
