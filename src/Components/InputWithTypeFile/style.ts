import styled from "styled-components";

export const FileInput = styled.input`
    position: relative;
    vertical-align: middle;
    display: flex;
    font-size: 0;
    height: 2.6rem;
    margin-bottom: 0 !important;

    &::file-selector-button {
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
        font-size: 1rem;
        z-index: 2;
    }

    &::file-selector-button:hover {
        box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
    }
`;

export const PreviewImageDiv = styled.div`
    display: flex;
    flex-direction: row !important;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
    margin-bottom: 0.5rem;

    > div:first-child {
        display: flex;
        flex-direction: row !important;
        align-items: flex-start;
        justify-content: flex-start;
        gap: 1rem;
        width: 80%;

        span.docs-span {
            border: 1px solid var(--color-input-border);
            padding: 7px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.08);
            width: 35%;
            height: 5.5rem;

            a {
                width: 100%;
                height: 100%;
                position: relative;

                > div {
                    width: 60%;
                    margin: 0 auto;
                }

                > span {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }
            }

            img[alt="document-preview"] {
                width: 92%;
                object-fit: contain;
                margin: auto;
                height: 100%;

                @media (max-width: 465px) {
                    width: 100%;
                }
            }
        }
    }
`;

export const InputFileLabel = styled.label`
    width: max-content;

    span.optional {
        background-color: #c0c0c0;
        color: white;
        padding: 4px 10px;
        margin-left: 8px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: var(--font400);
        letter-spacing: 1px;
    }
`;

export const InputFileContainerSpan = styled.span<{ content: string }>`
    margin-bottom: 0 !important;
    position: relative;
    width: 100%;
    display: inline-block;

    &::before {
        content: "${({ content }) => content}";
        position: absolute;
        left: 0.6rem;
        top: 50%;
        transform: translateY(-50%);
        min-width: 200px;
        width: 60%;
        color: black;
        font-size: 1rem;
        z-index: 1;
    }
`;
