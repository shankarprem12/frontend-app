import styled from "styled-components";

export const ShowImagesDiv = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    margin: 1rem 0 6px 0;

    > div {
        display: flex;
        align-items: center;
        gap: 0.5rem;

        img {
            width: 5rem;
            height: 5rem;
            object-fit: cover;
            border-radius: 12px;
        }
    }

    > svg {
        margin-left: 1rem;
    }

    .react-pdf__Page__canvas {
        border-radius: 8px;
    }
`;

export const FileUploadLabel = styled.label<any>`
    border: 1px solid;
    border-color: ${({ isError }) =>
        isError ? "var(--admin-mui-error)" : "var(--admin-mui-input-border)"};
    padding: 5px 14px;
    border-radius: 12px;
    width: 100%;
    font-weight: var(--font400);
    cursor: pointer;
    margin-top: 6px;
    color: ${({ isError }) => (isError ? "var(--admin-mui-error)" : "black")};

    :hover {
        border-color: ${({ isError }) =>
            isError ? "var(--admin-mui-error)" : "black"};
    }
`;
