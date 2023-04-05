import styled from 'styled-components'
import uploadButtonImg from '../../../Assets/uploadButtonImg.svg'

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
        margin-top: -1.5rem;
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
        border: 1px solid transparent;
    }

    input[type="file"] {
        position: relative;

        ::-webkit-file-upload-button {
            padding: 5px 10px 5px 20px;
            cursor: pointer;
            background: white;
            background-image: url(${uploadButtonImg});
            background-repeat: no-repeat;
            background-position: 5px center;
            border-radius: 12px;
            color: var(--color-primary);
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            border: 1px solid rgba(0, 0, 0, 0.09);
            transition-duration: 200ms;
            
            :hover {
                box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
            }
        }
    }
`
