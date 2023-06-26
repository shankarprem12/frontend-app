import styled from "styled-components";
import {
    ProfileCoachDivInterface,
    ProfileProgressDivInterface,
} from "./DetailsCoach";

export const ProfileCoachDiv = styled.div<ProfileCoachDivInterface>`
    > header {
        padding: var(--padding-top-right-left) 0;
        height: var(--all-hero-height);
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 3fr 1fr;
        align-items: end;
        color: white;
        background: ${({ bannerUrl }) =>
            bannerUrl
                ? `linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, #000000 100%), url(${bannerUrl})`
                : "linear-gradient(to bottom,var(--color-profile-header),black)"};
        background-position: center;
        background-repeat: no-repeat;
        background-size: cover;

        > div:first-child {
            position: relative;

            .MuiCircularProgress-indeterminate {
                width: 1rem !important;
                height: 1rem !important;
            }

            > img {
                height: 9rem;
                width: 10rem;
                float: right;
                object-fit: cover;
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
@media(max-width:465px){
    width: 1.5rem;    
    bottom: 45px;
}
                img {
                    width: 100%;
                }
            }
        }
        @media (max-width: 465px) {
            padding: 2rem 1rem 0rem;
            > div:first-child {
                > img {
                    height: 4rem;
                    width: 6rem;
                    border-top-right-radius: 12px;
                    border-top-left-radius: 12px;
                }
            }
            > div:nth-child(2) {
                h1 {
                    font-size:clamp(10px , 3.5vw, 1.5rem);
                }
                p {
                    font-size:clamp(8px , 2.5vw, 1rem);
                }
            }
        }
    }
`;

export const ProfileProgressDiv = styled.div<ProfileProgressDivInterface>`
    display: flex;
    gap: 1.5rem;
    width: 70%;
    @media (max-width:465px){
        width: 100%;
    }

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
            }
        }
    }

    @media (max-width:465px){
        gap: 2.5rem;
        div.profile-progress-value {
        width: 40%;
        display: flex;
    align-items: end;
        }
    }



    > button {
        width: max-content;
        margin: initial;
    }
`;

export const CompleteProfileDiv = styled.div`
    display: flex;
    justify-content: space-evenly;
    text-transform: capitalize;
    width: 85%;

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
    @media(max-width:465px){
        width: 100%;
    }
`;
