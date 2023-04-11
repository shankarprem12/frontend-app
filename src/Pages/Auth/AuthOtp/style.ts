import styled from "styled-components";

export const SignUpOtpDiv = styled.div`
    padding: 7rem 2rem;
    margin: 3rem 0 1rem;
    display: flex;
    flex-direction: column;
    justify-content: center;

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

    a {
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
    }
`;
