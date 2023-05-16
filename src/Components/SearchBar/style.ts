import styled from "styled-components";
import searchIcon from "../../Assets/searchIcon.svg";

export const StyledSearchBar = styled.div<any>`
    width: 60%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;

    img {
        position: absolute;
        right: 0;
        padding: 9px 10px;
        cursor: pointer;
    }

    input[type="search"] {
        width: 100%;
        color: black;
        text-transform: capitalize;
        padding: 10px 10px 10px 45px;
        outline: none;
        margin-bottom: 0;
        border-radius: 8px;
        transition: 400ms ease;
        border: 1.5px solid ${({ top }) => (top ? "white" : "black")};
        background: url(${searchIcon}) 10px center no-repeat white;

        ::placeholder {
            color: black;
            font-weight: var(--font300);
        }
        :-ms-input-placeholder {
            color: black;
            font-weight: var(--font300);
        }
        ::-ms-input-placeholder {
            color: black;
            font-weight: var(--font300);
        }
        :focus {
            border: 1.5px solid var(--color-primary);
        }
        ::-webkit-search-cancel-button {
            margin-right: 35px;
        }
    }
    @media (max-width: 768px) {
            display: none;
        }
`;
