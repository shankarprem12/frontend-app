import styled from "styled-components";

export const StyledBatchSection = styled.section<any>`
    > header {
        width: 100%;
        padding: var(--padding-top-right-left) 0;
        height: var(--all-hero-height);
        background: ${({ backgroundImage }) =>
            backgroundImage
                ? `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${backgroundImage})`
                : "linear-gradient(to bottom,var(--color-profile-header),black)"};
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;

        h1 {
            font-size: 3.5rem;
            color: white;
            margin-top: 3%;
            font-weight: var(--font600);
            text-transform: capitalize;

            span {
                color: var(--color-primary);
            }

            @media (max-width: 456px) {
                font-size: 2.5rem;
                margin-top: 0;

                span {
                    display: block;
                }
            }
        }
    }

    section {
        min-height: 90vh;
        padding: 60px 100px;
        border-top: 2px solid white;
        z-index: 1;
        position: relative;

        @media (max-width: 465px) {
            min-height: 70vh;
            padding: 1.5rem 1.5rem 3rem;
            overflow-x: auto;
        }
    }

    div.nothing-to-show {
        position: absolute;
        top: 25%;
        left: 50%;
        transform: translate(-50%, 0%);
        width: 80%;

        > div {
            width: 100px;
            height: 100px;

            img {
                width: 2rem;
            }
        }
    }
`;
