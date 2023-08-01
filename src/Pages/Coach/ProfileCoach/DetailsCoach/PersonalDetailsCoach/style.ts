import styled from "styled-components";

export const PersonalDetailsSection = styled.div`
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    @media (max-width: 465px) {
        margin-top: 5rem;
        width: 100%;
        float: none;
    }

    form {
        width: var(--card-width);
        margin-left: 17%;

        > div {
            margin-bottom: 2rem;
        }

        div.radio_button_container {
            display: flex;
            gap: 20px;
            margin-bottom: 10px;
        }

        input:not([type="radio"]) {
            width: 100%;
            padding: 0.5rem;
            border-radius: 12px;
            appearance: textfield;
            -moz-appearance: textfield;
            background-color: white;
            border: 1px solid transparent;
        }

        @media (max-width: 465px) {
            margin-left: 0;
            width: 70%;
            margin: 0 auto;
        }
    }
`;
