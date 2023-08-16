import styled from "styled-components";
import {
    ProfileCoachDivInterface,
    ProfileProgressDivInterface,
} from "./DetailsCoach";

export const ProfileCoachDiv = styled.div<ProfileCoachDivInterface>`
    > header {
        display: flex;
        padding: var(--padding-top-right-left) 0;
        height: var(--all-hero-height);
        width: 100%;
        color: white;
        background: ${({ bannerUrl }) =>
            bannerUrl
                ? `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${bannerUrl})`
                : "linear-gradient(to bottom,var(--color-profile-header),black)"};
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;

        @media (max-width: 465px) {
            padding: 0px 1rem 0px 1.5rem;

            > div {
                display: flex;
                justify-content: space-between;
            }
        }

        > div {
            display: grid;
            grid-template-columns: 1fr 3fr 1fr;
            align-items: end;
            padding: 0;

            > div:first-child {
                position: relative;

                .MuiCircularProgress-indeterminate {
                    width: 1rem !important;
                    height: 1rem !important;
                }

                > img {
                    width: 10rem;
                    height: 9rem;
                    float: right;
                    object-fit: cover;
                    background: #c9c9c9;
                    border-top-right-radius: 24px;
                    border-top-left-radius: 24px;
                    background: var(--color-search-input);
                }

                label {
                    width: 1.5rem;
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    display: flex;
                    border-radius: 100%;
                    display: flex;
                    align-items: center;
                    justify-content: center;

                    img {
                        width: 100%;
                    }
                }

                @media (max-width: 465px) {
                    width: 30%;
                    min-width: 110px;
                    > img {
                        width: 100%;
                        height: 7rem;
                    }
                }
            }

            > div:nth-child(2) {
                padding: ${({ addPadding }) =>
                    addPadding ? "0 0 10px 15px" : "0 10px 0"};
                display: flex;
                flex-direction: column;

                h1 {
                    font-size: 1.5rem;
                    font-weight: var(--font600);
                    text-transform: capitalize;
                    display: flex;
                    gap: 10px;
                    align-items: center;
                    justify-content: flex-start;
                    /* width: max-content; */

                    img {
                        width: 1.5rem;
                        margin-bottom: -5px;
                    }
                }

                > p {
                    font-size: 1rem;
                    font-weight: var(--font500);
                    margin-bottom: 0.5rem;
                }

                @media (max-width: 465px) {
                    /* width: 70%; */
                    padding-right: 0;
                    h1 {
                        font-size: 1.1rem;
                    }
                    p {
                        font-size: 0.9rem;
                        font-weight: var(--font400);
                    }
                }
            }

            > div:last-child {
                position: relative;

                label {
                    position: absolute;
                    cursor: pointer;
                    bottom: 10px;
                    right: 5px;
                    width: 3rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 100%;

                    img {
                        width: 100%;
                    }

                    @media (max-width: 465px) {
                        width: 1.5rem;
                        right: -5px;
                        bottom: 2rem;

                        img {
                            width: 100%;
                        }

                        .MuiCircularProgress-indeterminate {
                            width: 1.5rem !important;
                            height: 1.5rem !important;
                        }
                    }
                }
            }
        }
    }
`;

export const ProfileProgressDiv = styled.div<ProfileProgressDivInterface>`
    display: flex;
    gap: 1.5rem;
    width: 70%;
    margin-top: 0.5rem;

    div.profile-progress-value {
        position: relative;
        width: 40%;

        p {
            position: absolute;
            font-size: 12px;
            right: 0;
            bottom: 80%;
        }

        progress {
            border-radius: 10px;
            width: 100%;
            height: 5px;

            ::-webkit-progress-bar {
                background-color: white;
                border-radius: 10px;
            }
            ::-webkit-progress-value {
                transition: 500ms ease;
                background-color: ${({ isProfileComplete }) =>
                    isProfileComplete
                        ? "var(--color-payment-paid)"
                        : "var(--color-progress-bar)"};
                border-radius: 10px;
            }
            ::-moz-progress-bar {
                background-color: white;
                border-radius: 10px;
                transition: 500ms ease;
                background-color: ${({ isProfileComplete }) =>
                    isProfileComplete
                        ? "var(--color-payment-paid)"
                        : "var(--color-progress-bar)"};
            }
        }
    }

    > button {
        width: max-content;
        margin: initial;
    }

    @media (max-width: 465px) {
        gap: 0;
        width: 100%;
        justify-content: space-between;

        div.profile-progress-value {
            width: 40%;
            display: flex;
            align-items: end;

            p {
                font-size: 0.7rem !important;
                bottom: 50%;
            }
        }

        > button {
            padding: 5px 4px;
            font-size: 7.5px;
            font-weight: var(--font500);
            white-space: nowrap;
            margin: 0;
            gap: 4px;
            justify-content: space-around;

            img {
                width: 11px;
            }
        }
    }
`;

export const CompleteProfileDiv = styled.div`
    display: flex;
    justify-content: space-evenly;
    text-transform: capitalize;
    /* width: 85%; */
    margin-top: 0.5rem;

    a {
        color: var(--color-dull);
        border-bottom: 1.5px solid transparent;
        font-weight: var(--font400);
        padding: 0 15px 5px;

        &.active {
            color: white;
            font-weight: var(--font500);
            border-bottom: 1.5px solid white;
            margin-bottom: 2px;
        }
    }

    @media (max-width: 465px) {
        gap: 0.5rem;
        a {
            font-size: 0.9rem;
        }
    }
`;
