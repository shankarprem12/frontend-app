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
        border-bottom: 0.5px solid rgba(255, 255, 255, 0.5);
        padding: 0.5rem 0px;
        padding-right: ${({ userAccessToken }) =>
            userAccessToken ? "5px" : "0"};
    }

    nav {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;

        > div.first-child-div {
            width: 60%;
            display: flex;
            align-items: center;
            gap: 2rem;

            img[alt="logo"] {
                width: 3.5rem;
                cursor: pointer;
                object-fit: contain;
            }

            > div:last-child {
                display: flex;
                align-items: center;
                justify-content: space-evenly;
                width: 90%;

                @media (max-width: 465px) {
                    flex-direction: row-reverse;
                    padding: 0;
                }

                div.navSearchBar {
                    width: 70%;

                    @media (max-width: 465px) {
                        width: 95%;
                    }
                }

                div.navLocation {
                    width: 30%;
                    display: flex;
                    align-items: center;
                    justify-content: space-evenly;

                    height: 45px;
                    cursor: pointer;
                    padding: 0px 20px;
                    border-radius: 12px;
                    background-color: transparent;
                    transition: 150ms ease;
                    gap: 5px;
                    @media (max-width: 465px) {
                        width: 100%;
                        padding: 0 3px;
                        height: 38px;
                    }

                    &:hover {
                        background: ${({ top }) =>
                            top
                                ? "rgba(175, 175, 175, 0.3)"
                                : "rgba(255, 255, 255, 0.3)"};
                        backdrop-filter: blur(2px);
                    }

                    img {
                        transition: 400ms ease;
                        filter: ${({ top }) => (top ? "invert(100%)" : "none")};
                        width: 19px;
                    }

                    p {
                        transition: 400ms ease;
                        color: ${({ top }) => (top ? "black" : "white")};
                        text-align: center;
                        font-size: 13px;
                        width: 100px;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                    .locationCircle {
                        @media (max-width: 465px) {
                            display: none;
                        }
                    }
                }
            }

            @media (max-width: 465px) {
                justify-content: start;
                gap: 0.5rem;
                width: 60%;

                img[alt="logo"] {
                    width: 2.5rem;
                    cursor: pointer;
                    object-fit: contain;
                }
            }
        }

        a {
            transition: 400ms ease;
            transition-property: color;
            color: ${({ top }) => (top ? "black" : "white")};
            font-size: 16px;
            font-weight: var(--font300);
            border-bottom: 1px solid transparent;
            position: relative;
            margin-right: 2rem;

            &::after {
                content: "";
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 1.5px;
                background: ${({ top }) => (top ? "black" : "white")};
                visibility: hidden;
                opacity: 0;
                transition: 200ms ease;
            }

            :hover::after {
                opacity: 1;
                visibility: visible;
            }
        }

        /* > div.last-child-div {
            width: 40%;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 0.5rem;

            > div:first-child {
                display: flex;
                align-items: center;
                justify-content: flex-end;

                > a {
                    transition: 400ms ease;
                    transition-property: color;
                    color: ${({ top }) => (top ? "black" : "white")};
                    font-size: 16px;
                    font-weight: var(--font300);
                    border-bottom: 1px solid transparent;
                    position: relative;
                    margin-right: 2rem;

                    &::after {
                        content: "";
                        position: absolute;
                        bottom: 0;
                        left: 0;
                        width: 100%;
                        height: 1.5px;
                        background: ${({ top }) => (top ? "black" : "white")};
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
                    filter: ${({ top }) => (top ? "invert(100%)" : "initial")};
                }
                @media (max-width: 465px) {
                    justify-content: flex-end;
                }
            }

            > button {
                margin: 0;
            }
            @media (max-width: 465px) {
                gap: 1rem;

                div:last-child {
                    p {
                        font-size: 10px;
                    }
                }
            }
        } */
    }

    p#effective-date-para {
        color: var(--color-terms-side-link);
        font-weight: var(--font500);
        font-size: 1rem;
        @media (max-width:465px){
            width:60%;
            font-size: 0.7rem;
        }

        span#effective-date {
            color: #a8a8a8;
            font-weight: var(--font400);
        }
    }
`;
