import styled from "styled-components";

export const TooltipDiv = styled.div<any>`
    position: relative;
    width: max-content;

    // &::before {
    //     content: "";
    //     width: 10px;
    //     height: 10px;
    //     background: white;
    //     position: absolute;
    //     bottom: -50%;
    //     right: 40%;
    //     transform: translateX(50%);
    //     color: black;
    //     rotate: 45deg;
    //     visibility: ${({ show }) => (show ? "visible" : "hidden")};
    //     display: ${({ show }) => (show ? "block" : "none")};
    //     opacity: ${({ show }) => (show ? 1 : 0)};
    //     transition: 200ms ease;
    // }

    &::after {
        content: "${({ content }) => content}";
        border-radius: 6px;
        padding: 5px;
        width: auto;
        background: white;
        position: absolute;
        top: 110%;
        right: 50%;
        transform: translateX(50%);
        color: black;
        visibility: ${({ show }) => (show ? "visible" : "hidden")};
        opacity: ${({ show }) => (show ? 0.8 : 0)};
        transition: 200ms ease;
        border: 1px solid var(--profile-button-hover);
        font-size: 11px;
    }
`;
