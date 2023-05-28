import styled from "styled-components";

export const CoachRegForm = styled.form<{ token: string }>`
    padding: ${({ token }) => (token ? 0 : "1.5rem 2rem")};
    margin: 80px 0 8rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: ${({ token }) => (token ? 0 : "1.5rem")};

    h2 {
        text-align: center;
        margin-bottom: 1rem;
    }

    div {
        display: flex;
        flex-direction: column;
    }

    span {
        margin-bottom: -0.5rem;
    }

    > div:nth-child(1) {
        input {
            text-transform: capitalize;
        }
    }

    > p.invalid_form_error {
        margin-top: -20px;
    }

    > div.player_form_radio {
        gap: 30px;
        flex-direction: row;
        margin-top: ${({ token }) => (token ? 0 : "-1.5rem")};

        > div {
            flex-direction: row-reverse;
            align-items: center;
        }
    }

    > div.id_proof_radio {
        margin-top: -1.5rem;
    }

    div.location-div {
        input {
            padding: 0.5rem !important;
        }
    }

    label.label_for_input {
        font-weight: var(--font500);
        width: max-content;
        margin-bottom: 0.5rem;
    }
    span {
        margin-bottom: 0.5rem;
    }

    .label_for_radio {
        font-size: 14px;
        margin-left: 3px;
    }

    > div:last-child {
        display: block;

        button[type="submit"] {
            margin: 1rem 0;
            display: block;
            height: 25px;
            width: ${({ token }) => (token ? "100px" : "calc(100% - 1rem)")};
            text-transform: ${({ token }) =>
                token ? "capitalize" : "uppercase"};
        }
    }

    .MuiCircularProgress-indeterminate {
        width: 1.4rem !important;
        height: 1.4rem !important;
    }
`;
