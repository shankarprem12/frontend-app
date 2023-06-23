import styled from "styled-components";

export const TermsOfServicesSection = styled.section`
    padding-top: 80px;
    display: grid;
    grid-template-columns: 1fr 3fr;

    li,
    p {
        font-size: 0.9rem;
        line-height: 1.5rem;
        letter-spacing: 0.1px;
    }

    > div {
        &#side-navbar {
            background-color: var(--color-terms-side-bg);
            height: calc(100vh - 80px);
            padding: 60px 60px 0;

            h1 {
                margin-bottom: 3rem;
            }
            h1,
            h3 {
                color: var(--color-terms-side-link);
                font-weight: var(--font500);
                font-size: 1rem;
                cursor: pointer;
            }

            ul {
                display: flex;
                flex-direction: column;
                gap: 1.5rem;
            }
        }

        &#content-container {
            padding-right: 60px;
            display: flex;
            align-items: center;
            justify-content: center;

            a {
                background-color: var(--color-terms-side-bg);
                padding: 0 5px;

                &:hover {
                    color: var(--color-primary);
                    text-decoration: underline;
                }
                &:active {
                    color: red;
                }
            }

            > div {
                height: calc(100vh - 120px);
                margin: auto;
                padding: 0 60px 60px;
                overflow-y: scroll;
                scroll-behavior: smooth;

                ::-webkit-scrollbar {
                    width: 8px;
                    background: var(--color-third) !important;
                    border-radius: 12px;
                }

                ::-webkit-scrollbar-thumb {
                    background: var(--color-primary) !important;
                    border-radius: 12px;
                }

                section#terms-of-service {
                    padding-top: 60px;
                }

                strong#notice {
                    display: block;
                    margin: 1rem 0;
                }

                h2 {
                    font-size: 1.2rem;
                    font-weight: var(--font600);
                    margin: 2rem 0 1rem;
                }

                h4 {
                    font-weight: var(--font500);
                    text-decoration: underline;
                    margin-bottom: 0.5rem;
                    margin-top: 1rem;
                    font-size: 1rem;
                }

                ul {
                    padding-left: 1rem;
                    margin: 1rem;

                    li {
                        list-style-type: disc;
                        margin: 5px 0;
                    }
                }

                > section > p > span {
                    display: block;

                    span {
                        font-weight: var(--font500);
                    }
                }
            }
        }
    }
`;
