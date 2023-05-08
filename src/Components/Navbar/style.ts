import styled from "styled-components";
import { NavbarHeaderInterface } from "./Navbar";

export const NavbarMainHeader = styled.header<NavbarHeaderInterface>`
    width: 100%;
    padding: 12px 60px;
    position: fixed;
    top: 0px;
    transition: 400ms ease;
    background: ${({ top }) =>
        top
            ? "white"
            : "linear-gradient(to top, rgba(0, 0, 0, 0) 0%, #000000 300%)"};
    box-shadow: ${({ top }) =>
        top ? "rgb(169 169 169 / 56%) 0px 0px 5px 2px" : "none"};
    z-index: 100;

    > div {
        > nav {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;

            > div:first-child {
                width: 55%;
                display: flex;
                align-items: center;
                justify-content: space-between;

                img[alt="logo"] {
                    width: 3.5rem;
                    cursor: pointer;
                    object-fit: contain;
                }

                > div:last-child {
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    img {
                        transition: 400ms ease;
                        filter: ${({ top }) => (top ? "invert(100%)" : "none")};
                    }

                    select {
                        padding: 6px;
                        transition: 400ms ease;
                        border: 1.5px solid transparent;
                        cursor: pointer;
                        color: ${({ top }) => (top ? "black" : "white")};
                        text-transform: capitalize;
                        text-align: center;
                        -webkit-appearance: none;
                        -moz-appearance: none;
                        outline: 0;
                        background: transparent;

                        option {
                            color: black;
                        }
                    }
                }
            }

            > div:last-child {
                width: 35%;
                display: flex;
                align-items: center;
                justify-content: space-between;

                > div:first-child {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 53%;

                    > a {
                        transition: 400ms ease;
                        transition-property: color;
                        color: ${({ top }) => (top ? "black" : "white")};
                        font-size: 16px;
                        font-weight: var(--font300);
                        border-bottom: 1px solid transparent;
                        position: relative;

                        &::after {
                            content: "";
                            position: absolute;
                            bottom: 0;
                            left: 0;
                            width: 100%;
                            height: 1.5px;
                            background: ${({ top }) =>
                                top ? "black" : "white"};
                            visibility: hidden;
                            opacity: 0;
                            transition: 200ms ease;
                        }

                        :hover::after {
                            opacity: 1;
                            visibility: visible;
                        }
                    }
                }
            }
        }
    }
`;
