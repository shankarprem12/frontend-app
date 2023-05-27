import styled from "styled-components";

export const StyledBatchSection = styled.section<any>`
    > header {
        width: 100%;
        padding: var(--padding-top-right-left) 0;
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
            font-weight: var(--font600);
            height: 9rem;
            text-transform: capitalize;

            span {
                color: var(--color-primary);
            }
        }
    }

    section {
        min-height: 40vh;
        padding: 60px 100px;
        border-top: 2px solid white;
        z-index: 1;
        position: relative;
    }
`;
