import styled from "styled-components";
import searchIcon from "../../Assets/searchIcon.svg";

export const StyledSearchBar = styled.div<any>`
    width: 100%;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    > div:first-child {
        position: relative;
        display: flex;
        width: 100%;

        input[type="search"] {
            z-index: 1;
            width: 100%;
            color: black;
            text-transform: capitalize;
            padding: 10px 10px 10px 45px;
            outline: none;
            margin-bottom: 0;
            border-top-left-radius: 8px;
            border-top-right-radius: 8px;
            border: 1px solid ${({ top }) => (top ? "white" : "#979797")};
            background: url(${searchIcon}) 10px center no-repeat white;
            @media (max-width:768px){
                width: clamp(1rem, 45vw, 8.5rem);
                height:38px;
               
            }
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
            ::-webkit-search-cancel-button {
                margin-right: 10px;
            }
        }

        .MuiCircularProgress-indeterminate {
            width: 1rem !important;
            height: 1rem !important;
            position: absolute !important;
            right: 45px !important;
            z-index: 1 !important;
        }
    }

    > ul.search-dropdown {
        position: absolute;
        top: 65%;
        right: 0;
        left: 0;
        width: 100%;
        background: white;
        border-radius: 12px;
        padding: 20px 0 0;
        overflow: hidden;
        border: 1px solid ${({ top }) => (top ? "white" : "#979797")};
        @media (max-width:768px){
            width: clamp(1rem, 45vw, 8.5rem);
        }

        span.search-divide-heading {
            color: rgba(0, 0, 0, 0.4);
            padding-left: 10px;
            font-weight: var(--font600);
        }

        > div {
            margin-bottom: 0.5rem;
        }

        li {
            cursor: pointer;
            padding: 3px 10px;
            text-transform: capitalize;

            &:hover {
                background: var(--color-third);
            }
            &:last-child {
                padding-bottom: 5px;
            }
        }
    }

    @media (max-width: 768px) {
        /* display: none; */
        display: ${({mobileSearch})=>mobileSearch?"block":"none"};
    }
`;
