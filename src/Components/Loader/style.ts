import styled from "styled-components";
import { LoaderPropsInterface } from "./Loader";

export const LoaderContainer = styled.div<LoaderPropsInterface>`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: ${({ minHeight }) => (minHeight ? minHeight : "95vh")};
    width: "100%";
    background-color: transparent;
    z-index: 9998;

    .MuiCircularProgress-indeterminate {
        width: ${({ small }) => (small ? "1rem !important" : "40px")};
        height: ${({ small }) => (small ? "1rem !important" : "40px")};
    }
`;
