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
