import styled from 'styled-components'
import { NavbarMainHeaderType } from './Navbar'
import searchIcon from '../../Assets/searchIcon.svg'

export const NavbarMainHeader = styled.header < NavbarMainHeaderType > `
    width: 100%;
    padding: 12px 60px;
    position: sticky;
    top: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--background-primary);
    box-shadow: ${({ top }) => (top ? '0 0 20px black' : 'none')};
    transition: all 300ms ease;
    z-index: 100;

    > nav {
        display: grid;
        grid-template-columns: 1fr 1fr;
        width: 100%;

        > div {
            display: flex;
            align-items: center;

            &:nth-child(1) {
                justify-content: flex-start;

                img:first-child {
                    width: 2.5rem;
                    margin-right: 3.5rem;
                    cursor: pointer;
                }

                img:last-child {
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
                    border-radius: 8px;
                    border: 1.5px solid transparent;
                    background-image: url(${searchIcon});
                    background-position: 10px center;
                    background-repeat: no-repeat;
                    background-color: #f8f8ff;
                    transition: 100ms ease;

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
            }

            &:nth-child(2) {
                justify-content: flex-end;

                > div {
                    margin-right: 60px;

                    select {
                        padding: 6px;
                        border-radius: 8px;
                        margin: 5px;
                        border: 1.5px solid transparent;
                        cursor: pointer;
                        transition: 100ms ease;
                        color: var(--color-primary);
                        text-transform: capitalize;
                        width: 80px;
                        text-align: center;
                        -webkit-appearance: none;
                        -moz-appearance: none;
                        outline: 0;
                    }

                    img {
                        vertical-align: text-bottom;
                    }
                }
            }
        }
    }
`
