import styled from "styled-components";

export const RegisterPlayerForm = styled.form`
    padding: 1.5rem 2rem;
    margin: 80px 0 8rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;

    h2 {
        text-align: center;
        margin-bottom: 1rem;
    }
    @media (max-width: 465px) {
        gap: 21px;
        margin: 141px 0 0rem;
        h2 {
            font-size: 16px;
        }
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
        width: max-content;
        margin-bottom: 0.5rem;
    }

    .label_for_radio {
        font-size: 14px;
        margin-left: 3px;
    }

    button[type="submit"] {
        margin: 1rem 0;
        display: block;
        width: calc(100% - 1rem);
        text-transform: uppercase;
    }
    @media (max-width: 465px) {
        label {
            font-size: 12px;
        }
        label.label_for_input {
            font-size: 12px;
        }
        .label_for_radio {
            font-size: 12px;
        }
    }
`;
