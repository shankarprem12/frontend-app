import styled from 'styled-components'
import { SignUpPhoneInterface } from '../Pages/SignUp/SignUpPhone/SignUpPhone'

export const SectionWrapper = styled.section`
    width: var(--card-width);
    background-color: var(--color-third);
    border-radius: 12px;
    margin: auto;

    h2 {
        font-size: 1.5rem;
        font-weight: var(--font600);
    }

    input:not([type="radio"]) {
        width: 100%;
        padding: 0.5rem;
        margin-bottom: 0.5rem;
        border-radius: 12px;
        appearance: textfield;
        -moz-appearance: textfield;
        background-color: white;
        border: 1px solid transparent;
    }
`

export const StyledInputDiv = styled.div < SignUpPhoneInterface > `
    input {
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

    input[type="file"] {
        position: relative;
    }
    
    input[type="file"]::-webkit-file-upload-button {
        padding: 5px 10px 5px 20px;
        cursor: pointer;
        background: url("/src/Assets/uploadButtonImg.svg") 5px center no-repeat white;
        border-radius: 12px;
        color: var(--color-primary);
        position: absolute;
        top: 50%;
        right: 0;
        transform: translateY(-50%);
        border: 1px solid rgba(0, 0, 0, 0.09);
        transition-duration: 200ms;
    }
    
    input[type="file"]::-webkit-file-upload-button:hover {
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
    }
`
