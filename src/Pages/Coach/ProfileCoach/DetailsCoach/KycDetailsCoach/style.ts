import styled from "styled-components";

export const KycDetailsSection = styled.section`
    padding: 3rem 0 5rem;
    border-left: 1.5px solid var(--color-input-border);
    width: 80%;
    float: right;

    form {
        width: var(--card-width);
        margin-left: 20%;

        > div {
            margin-bottom: 2rem;
        }

        div.radio_button_container {
            display: flex;
            gap: 20px;
            margin-bottom: 10px;
        }
    }
`;
