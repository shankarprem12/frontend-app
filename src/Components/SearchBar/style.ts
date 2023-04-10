import styled from 'styled-components'
import searchIcon from '../../Assets/searchIcon.svg'

export const StyledSearchBar = styled.div`
    width: 60%;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
        transform: translateX(-100%);
        padding: 9px 10px;
        cursor: pointer;
    }

    input[type="search"] {
        width: 60%;
        color: var(--color-primary);
        text-transform: capitalize;
        padding: 10px 10px 10px 35px;
        outline: none;
        margin-bottom: 0;
        border-radius: 8px;
        transition: 100ms ease;
        border: 1.5px solid transparent;
        background: url(${searchIcon}) 10px center no-repeat #f8f8ff;

        ::placeholder {
            color: var(--color-primary);
        }
        :-ms-input-placeholder {
            color: var(--color-primary);
        }
        ::-ms-input-placeholder {
            color: var(--color-primary);
        }
        :focus {
            border: 1.5px solid var(--color-primary);
        }
        ::-webkit-search-cancel-button {
            margin-right: 35px;
        }
    }
`
