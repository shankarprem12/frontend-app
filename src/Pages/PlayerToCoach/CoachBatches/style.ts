import styled from "styled-components";

export const CoachBatchesDiv = styled.div<any>`
    padding: 60px 80px;
    display: ${({ showBatchDetails }) => (showBatchDetails ? "" : "grid")};
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
`;
