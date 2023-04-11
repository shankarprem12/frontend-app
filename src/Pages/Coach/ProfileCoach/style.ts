import styled from "styled-components";
import userAbout from "../../../Assets/userAbout.svg";
import userAward from "../../../Assets/userAward.svg";

export const ProfileCoachSection = styled.section`
    header {
        padding: 0 60px;
        width: 100%;
        height: 50vh;
        display: grid;
        grid-template-columns: 1fr 3fr 1fr;
        background: linear-gradient(
            to bottom,
            var(--color-profile-header),
            black
        );
        align-items: end;
        color: white;

        > div:first-child {
            position: relative;

            > img {
                width: 10rem;
                float: right;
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
            }
        }

        > div:nth-child(2) {
            padding: 0 20px 10px;
            display: flex;
            align-items: end;

            > button {
                margin-bottom: 3px;
            }

            div.user-brief-info {
                margin-right: 30px;

                h1 {
                    font-size: 1.5rem;
                    font-weight: var(--font600);
                }
                > p {
                    font-size: 1rem;
                    font-weight: var(--font500);
                    margin-bottom: 0.5rem;
                }

                > div.profile-progress {
                    position: relative;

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
                            background-color: var(--color-progress-bar);
                            border-radius: 10px;
                        }
                        ::-moz-progress-bar {
                            background-color: white;
                            border-radius: 10px;
                        }
                    }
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
            }
        }
    }
`;

export const ProfileSection = styled.section`
    padding: 7rem 10rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;

    div {
        position: relative;
        h2 {
            font-weight: var(--font500);
            font-size: 2rem;
        }

        p {
            font-weight: var(--font400);
            font-size: 14px;
        }
    }

    div::before {
        content: "";
        position: absolute;
        height: 40px;
        width: 40px;
        left: -60px;
        top: 2px;
    }

    div:nth-child(1)::before {
        background: url(${userAbout}) no-repeat center;
    }
    div:nth-child(2)::before {
        background: url(${userAward}) no-repeat center;
    }
    div:nth-child(3)::before {
        background: url(${userAbout}) no-repeat center;
    }
`;
