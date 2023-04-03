import styled from 'styled-components'
import { SignUpPhoneInterface } from '../../SignUp/SignUpPhone/SignUpPhone'

export const StyledInputDiv = styled.div < SignUpPhoneInterface > `
    > input {
        outline: ${({ error }) =>
            error ? '1px solid red' : '1px solid var(--color-input-border)'};
        };
    }
`

export const RegisterPlayerForm = styled.form`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 1.5rem 2rem;
    margin: 2rem 0;

    h2 {
        text-align: center;
        margin-bottom: 1rem;
    }

    div {
        display: flex;
        flex-direction: column;
    }

    > p.invalid_form_error {
        margin-top: -20px;
    }

    > div.player_form_radio {
        gap: 30px;
        flex-direction: row;
        margin-top: -0.8rem;

        > div {
            flex-direction: row-reverse;
            align-items: center;
        }
    }

    > div.id_proof_radio {
        margin-top: -1.8rem;
    }

    label.label_for_input,
    span {
        font-weight: var(--font500);
        width: max-content;
        margin-bottom: 0.5rem;
    }

    .label_for_radio {
        font-size: 14px;
        margin-left: 3px;
    }

    span {
        margin-bottom: -0.5rem;
    }

    button[type="submit"] {
        margin-top: 2rem;
        text-transform: uppercase;
    }

    input:not([type="radio"]) {
        width: 100%;
        padding: 0.5rem;
        margin-bottom: 0.5rem;
        border-radius: 12px;
        -moz-appearance: textfield;
        background-color: white;
        border: 1.5px solid transparent;
    }
`
