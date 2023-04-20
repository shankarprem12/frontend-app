import styled from "styled-components";
import { NavbarHeaderInterface } from "./Navbar";

export const NavbarMainHeader = styled.header<NavbarHeaderInterface>`
    width: 100%;
    padding: 12px 60px;
    position: fixed;
    top: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ top }) => (top ? "black" : "transparent")};
    box-shadow: ${({ top }) => (top ? "0 0 20px black" : "none")};
    transition: 400ms ease all;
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
            justify-content: space-between;
            width: 30%;
            
            > div.location-select {
                display: flex;
                margin-right: 20px;

                select {
                    padding: 6px;
                    border-radius: 8px;
                    margin: 5px;
                    border: 1.5px solid transparent;
                    cursor: pointer;
                    transition: 100ms ease;
                    color: white;
                    text-transform: capitalize;
                    width: 80px;
                    text-align: center;
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    outline: 0;
                    background: transparent;
                }

                img {
                    vertical-align: text-bottom;
                }

                @media only screen and (max-width: 768px) {
                    display: none;
                }
            }
        }
    }
`;
