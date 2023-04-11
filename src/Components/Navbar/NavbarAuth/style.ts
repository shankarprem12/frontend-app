import styled from "styled-components";
import { NavbarHeaderInterface } from "./NavbarAuth";

export const NavbarMainHeader = styled.header<NavbarHeaderInterface>`
    width: 100%;
    padding: 12px 60px;
    position: fixed;
    top: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: black;
    box-shadow: ${({ top }) => (top ? "0 0 20px black" : "none")};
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
    }
`;
