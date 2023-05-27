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

    @media (max-width: 465px) {
        padding: 2px 5px;
        border-bottom: 0.5px solid rgba(255, 255, 255, 0.5);
    }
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

                div.burger-menu {
                    display: none;
                }
                @media (max-width: 465px) {
                    div.burger-menu {
                        display: flex;
                        flex-direction: column;
                        gap: 6px;
                        > div {
                            width: 20px;
                            height: 2px;
                            background-color: gray;
                        }
                    }
                }

                img[alt="logo"] {
                    width: 3.5rem;
                    cursor: pointer;
                    object-fit: contain;
                }
                > div:last-child {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 5px;

                    img {
                        transition: 400ms ease;
                        filter: ${({ top }) => (top ? "invert(100%)" : "none")};
                        width: 21px;
                    }

                    p {
                        transition: 400ms ease;
                        color: ${({ top }) => (top ? "black" : "white")};
                        font-size: 1rem;
                        cursor: default;
                    }
                }
                @media (max-width: 465px) {
                    justify-content: start;
                    gap: 0.5rem;
                    img[alt="logo"] {
                        width: 2.5rem;
                        cursor: pointer;
                        object-fit: contain;
                    }
                    > div:last-child {
                        display: none;
                    }
                }
            }

            > div:last-child {
                width: 35%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 0.5rem;

                > div:first-child {
                    display: flex;
                    align-items: center;
                    justify-content: center;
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
                    > div > img[alt="search_icon"] {
                        filter: ${({ top }) => (top ? "invert(100%)" : "")};
                    }
                    @media (max-width: 465px) {
                        justify-content: flex-end;
                    }
                }

                > button {
                    width: 130px;
                }
                @media (max-width: 465px) {
                    width: 100%;
                    gap: 1rem;
                    padding: 0.5rem 0;

                    div:last-child {
                        p {
                            font-size: 10px;
                        }
                    }
                }
            }
        }
    }

    @media (max-width: 768px) {
    }
`;
