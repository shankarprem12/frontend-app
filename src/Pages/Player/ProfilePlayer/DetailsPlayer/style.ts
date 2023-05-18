import styled from "styled-components";
import playerHeroDefault from "../../../../Assets/playerHeroDefault.webp";

export const ProfilePlayerDiv = styled.div<any>`
    > header {
        padding: var(--padding-top-right-left) 0;
        width: 100%;
        display: grid;
        grid-template-columns: 1fr 3fr 1fr;
        background: linear-gradient(
                to bottom,
                rgba(0, 0, 0, 0) 30.44%,
                rgba(0, 0, 0, 0.47) 55.59%,
                #000000 95.4%
            ),
            url(${playerHeroDefault}) no-repeat center center;
        background-size: cover;
        height: var(--all-hero-height);
        align-items: end;
        color: white;

        @media (max-width: 465px){
            padding: 0 1.5rem;
        }
        > div:first-child {
            position: relative;

            > div {
                background: black;

                img {
                    width: 10rem;
                    float: right;
                    background: #c9c9c9;
                    border-top-left-radius: 20px;
                    border-top-right-radius: 20px;
                }
            }

            button {
                all: unset;
                cursor: pointer;
                width: 2rem;
                position: absolute;
                top: 10px;
                right: 10px;
                display: flex;
                border-radius: 100%;

                img {
                    width: 100%;
                }
                @media (max-width:465px){
                    width: 1rem;
                    top: 8px;
                    right: 8px;
                }
            }
        }

        > div:nth-child(2) {
            padding: ${({ addPadding }) =>
                addPadding ? "0 20px 0" : "0 20px 10px"};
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
            @media (max-width:465px){
                h1{
                    font-size: 10px;
                }
            }

            > p {
                font-size: 1rem;
                font-weight: var(--font500);
                margin-bottom: 0.5rem;
            }
            @media (max-width:465px){
                padding-right: 0;
                p{
                    font-size: 8px;
                }
            }
        }

        > div:last-child {
            position: relative;

            button {
                all: unset;
                cursor: pointer;
                position: absolute;
                bottom: 10px;
                right: 5px;
                width: 3rem;
                display: flex;
                border-radius: 100%;

                img {
                    width: 100%;
                }
                @media (max-width: 465px){
                    font-size: 8px;
                }
            }
        }
    }
`;

export const ProfileProgressDiv = styled.div<any>`
    display: flex;
    gap: 1.5rem;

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
        @media (max-width:465px){
            width: 60%;
        }
    }
`;

export const CompleteProfileDiv = styled.div`
    display: flex;
    justify-content: space-evenly;
    text-transform: capitalize;

    a {
        color: black;
        border-bottom: 1.5px solid transparent;
        padding: 0 15px 5px;

        &.active {
            color: white;
            font-weight: var(--font500);
            border-bottom: 1.5px solid white;
            margin-bottom: 2px;
        }
    }
`;
