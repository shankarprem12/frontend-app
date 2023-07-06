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
        position: sticky;
        background-color: transparent;
        box-shadow: none;
    }
    > div {
        .side-bar {
            display: none;
            @media (max-width: 465px) {
                display: block;
                position: absolute;
                /* left:120rem; */
                top: 0;
                width: 70%;
                height: 100vh;
                background-color: white;

                .container {
                    p {
                        font-size: clamp(10px, 3.5vw, 1rem);
                    }
                    span {
                        font-size: clamp(8px, 3.5vw, 1rem);
                    }
                    img {
                        width: 100%;
                    }
                    .top-section {
                        margin: 0.75rem;
                    }
                    /* margin: 1.2rem; */
                    .profile-section {
                        margin: 1rem;
                        width: 12rem;
                        background-color: whitesmoke;
                        padding: 0.5rem;
                        border-radius: 4rem;
                        .profile-capsule {
                            display: flex;
                            /* justify-content:center; */
                            gap: 1rem;
                            align-items: center;
                        }
                    }
                    .side-link {
                        padding: 1rem 0rem;
                        .link-wrapper {
                            padding: 1rem;
                            border-bottom: 0.5px solid #d1d1d1;
                        }
                    }
                }
            }
        }

        > nav {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;

            > div.first-child-div {
                width: 60%;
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
                    /* border:2px solid yellow; */
                    display: flex;
                    align-items: center;
                    justify-content: space-evenly;
                    width: 100%;
                    @media (max-width: 465px) {
                        flex-direction: row-reverse;
                    }

                    div.navSearchBar {
                        width: 380px;
                    }
                    div.navLocation {
                        display: flex;
                        align-items: center;
                        justify-content: space-evenly;
                        width: 23%;
                        height: 45px;
                        cursor: pointer;
                        padding: 0px 6px;
                        border-radius: 12px;
                        background-color: transparent;
                        transition: 150ms ease;
                        gap: 5px;
                        @media (max-width: 465px) {
                            width: 55%;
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
                            filter: ${({ top }) =>
                                top ? "invert(100%)" : "none"};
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
                            /* display: block; */
                            @media (max-width: 465px) {
                                display: none;
                            }
                        }
                    }

                    /* div:last-child{
                    
                    display: flex;
                    align-items: center;
                    justify-content: space-evenly;
                    width: 23%;
                    height: 45px;
                    cursor: pointer;
                    padding: 0px 6px;
                    border-radius: 12px;
                    background-color: transparent;
                    transition: 150ms ease;
                    gap: 5px;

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
                    } */
                }
                @media (max-width: 465px) {
                    justify-content: start;
                    gap: 0.5rem;
                    img[alt="logo"] {
                        width: 2.5rem;
                        cursor: pointer;
                        object-fit: contain;
                    }
                    /* > div:last-child {
                        display: none;
                    } */
                }
            }

            > div.last-child-div {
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
                        filter: ${({ top }) =>
                            top ? "invert(100%)" : "initial"};
                    }
                    @media (max-width: 465px) {
                        justify-content: flex-end;
                    }
                }

                > button {
                    /* width: 130px; */
                    margin: 0;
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

            p#effective-date-para {
                color: var(--color-terms-side-link);
                font-weight: var(--font500);
                font-size: 1rem;

                span#effective-date {
                    color: #a8a8a8;
                    font-weight: var(--font400);
                }
            }
        }
    }
`;
