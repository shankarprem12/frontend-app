import styled from "styled-components";

export const SignUpOtpDiv = styled.div`
    padding: 5rem 2rem;
    margin: 110px 0 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;

    /* @media (max-width: 465px) {
        margin: 12rem 0 0;
    } */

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

    p.invalid_form_error {
        font-size: 12px !important;
        margin-bottom: 0.8rem;
        margin-top: -8px;

        br {
            display: none;
            @media (max-width: 465px) {
                display: block;
            }
        }

        span {
            font-weight: var(--font500);
        }
    }

    > div {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        width: 100%;

        input:focus {
            border: 0;
            outline: 0;
        }
    }

    button {
        all: unset;
        display: flex;
        width: max-content;
        gap: 8px;
        font-size: 0.8rem;

        img {
            transition: 200ms ease all;
        }

        :hover img {
            transform: translateX(3px);
        }

        .hrsMPD {
            margin-left: 0.8rem;
        }

        .MuiCircularProgress-indeterminate {
            width: 1rem !important;
            height: 1rem !important;
        }
    }

    input[type="number"]:disabled {
        background-color: var(--color-third);
        cursor: not-allowed;
    }
`;
