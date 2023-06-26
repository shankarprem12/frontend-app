import styled from "styled-components";

export const CoachBatchesDiv = styled.div<any>`
    padding: 60px 80px;
    display: ${({ showBatchDetails }) => (showBatchDetails ? "" : "grid")};
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    position: relative;

    div.nothing-to-show {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, 0%);
        padding-bottom: 3rem;

        > div {
            width: 100px;
            height: 100px;

            img {
                width: 2rem;
            }
        }
    }

    @media (max-width: 465px) {
        padding: 4rem 1rem;
        grid-template-columns: repeat(1, 1fr);
        gap: 1rem;
    }
`;
