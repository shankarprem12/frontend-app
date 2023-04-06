import styled from 'styled-components'
import { NavbarHeaderInterface } from './Navbar'

export const NavbarMainHeader = styled.header < NavbarHeaderInterface > `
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
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        > img {
            width: 3.5rem;
            cursor: pointer;
            object-fit: contain;
        }

        div.location-get-started {
            display: flex;
            align-items: center;
            justify-content: flex-end;

            div {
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
`
