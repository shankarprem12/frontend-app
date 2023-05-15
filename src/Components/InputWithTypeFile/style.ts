import styled from "styled-components";

export const FileInput = styled.input`
    position: relative;

    &::-webkit-file-upload-button {
        padding: 5px 10px 5px 20px;
        cursor: pointer;
        background: url("/src/Assets/uploadButtonImg.svg") 5px center no-repeat
            white;
        border-radius: 12px;
        color: var(--color-primary);
        position: absolute;
        top: 50%;
        right: 0;
        transform: translateY(-50%);
        border: 1px solid rgba(0, 0, 0, 0.09);
        transition-duration: 200ms;
    }

    &::-webkit-file-upload-button:hover {
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
    }
`;

export const PreviewImageDiv = styled.div`
    display: flex;
    flex-direction: row !important;
    align-items: center;
    gap: 1rem;
    margin-bottom: 10px;

    span {
        border: 1px solid var(--color-input-border);
        padding: 10px;
        border-radius: 10px;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
        width: 20% !important;
        height: 100%;
        position: relative;

        img[alt="document-preview"] {
            width: 100%;
            object-fit: cover;
        }
        img[alt="delete"] {
            width: 18px;
            position: absolute;
            top: -5px;
            right: -5px;
            border: 1px solid var(--color-input-border);
            border-radius: 100%;
            background: white;
            padding: 3px;
            cursor: pointer;
        }
    }
`;
