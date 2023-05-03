import styled from "styled-components";

export const DropDownStyledDiv = styled.div<any>`
    position: relative;

    > div.select-type-input {
        border: 1px solid
            ${({ errors }) => (errors ? "red" : "var(--color-input-border)")};
        border-radius: 12px;
        background: white;
        padding: 1px;
        cursor: pointer;
        position: relative;

        img[alt="drop-arrow"] {
            width: 12px;
            position: absolute;
            right: 10px;
            top: 50%;
            transform: translateY(-50%);
        }

        input {
            cursor: pointer;
            height: 36px;
            padding-left: 0.5rem;
            caret-color: transparent;
            
            :focus {
                border: var(--color-input-border);
                outline: var(--color-input-border);
            }
        }
    }

    div.dropdown-list {
        position: absolute;
        top: 105%;
        left: 50%;
        transform: translateX(-50%);
        width: 100%;
        background: white;
        border-radius: 12px;
        padding: 10px 0;
        box-shadow: 0 0 5px 1px gray;
        font-size: 14px;
        max-height: 150px;
        cursor: default;
        overflow-y: scroll;

        p {
            padding: 2px 10px;
            :hover {
                background: var(--color-input-border);
            }
        }
    }
`;
