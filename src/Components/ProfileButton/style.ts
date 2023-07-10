import styled from "styled-components";

export const ProfileIconsContainer = styled.div<any>`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    position: relative;
    gap: 20px;
    height: 50px;

    img {
        cursor: pointer;
        filter: ${({ top }) => (top ? "initial" : "invert(100%)")};
    }

    img#userDp {
        width: 3rem;
        height: 3rem;
        border-radius: 100%;
        transition: 200ms ease;
        margin-right: -8px;
        filter: none;
        border: 1px solid transparent;
        object-fit: cover;

        :hover {
            border: 1px solid ${({ top }) => (top ? "white" : "black")};
        }
    }

    img#show-more-details {
        width: 1rem;
        padding: 5px 0;
    }

    > div.dropdown-menu {
        width: 120px;
        border: 1px solid var(--profile-button-hover);
        display: flex;
        flex-direction: column;
        justify-content: center;
        position: absolute;
        top: 110%;
        right: -22px;
        background: white;
        border-radius: 14px;
        transition: 300ms ease;
        transform: ${({ show }) =>
            show ? "translateY(0)" : "translateY(-20px)"};
        opacity: ${({ show }) => (show ? 1 : 0)};
        visibility: ${({ show }) => (show ? "visible" : "hidden")};

        button {
            all: unset;
            color: black;
            font-weight: var(--font500);
            font-size: 14px;
            text-align: center;
            cursor: pointer;
            padding: 8px 10px;
            border-bottom: 0.5px solid var(--color-batch-text);

            &:last-child {
                border-bottom: 0.5px solid transparent;
                border-bottom-right-radius: 12px;
                border-bottom-left-radius: 12px;
            }

            &:first-child {
                border-top-right-radius: 12px;
                border-top-left-radius: 12px;
                position: relative;

                &::after {
                    content: "";
                    position: absolute;
                    top: -0.5px;
                    right: 15px;
                    background: white;
                    width: 15px;
                    height: 15px;
                    transform: translate(-50%, -50%) rotate(45deg);
                    border-top: 1px solid var(--profile-button-hover);
                    border-left: 1px solid var(--profile-button-hover);

                    @media (max-width: 465px) {
                        right: 8px;
                    }
                }

                :hover::after {
                    background: var(--profile-button-hover);
                }
            }

            :hover {
                background: var(--profile-button-hover);
                z-index: 2;
            }
        }
        @media (max-width: 465px) {
            right: -17px;
        }
    }

    @media (max-width: 465px) {
        gap: 1.5rem;
    }
`;
