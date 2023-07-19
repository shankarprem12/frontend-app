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
            width: 10px;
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
            text-transform: capitalize;

            :focus {
                border: var(--color-input-border);
                outline: var(--color-input-border);
            }

            @media (max-width: 465px) {
                cursor: none;
            }
        }
    }

    div.dropdown-list {
        z-index: 10;
        position: absolute;
        top: 104%;
        left: 50%;
        transform: translateX(-50%);
        width: 101%;
        background: white;
        border-radius: 12px;
        padding: 7px 10px 7px 0;
        box-shadow: 0px 0px 8px rgba(0, 0, 0, 0.16);
        font-size: 14px;
        max-height: 150px;
        cursor: default;
        overflow: hidden;

        div {
            overflow-y: scroll;
        }

        p {
            padding: 2px 10px;
            text-transform: capitalize;
            :hover {
                background: var(--color-third);
            }
        }
    }
`;
