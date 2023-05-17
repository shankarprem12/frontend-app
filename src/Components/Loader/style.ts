import styled from "styled-components";
import { LoaderPropsInterface } from "./Loader";

export const LoaderContainer = styled.div<LoaderPropsInterface>`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: ${({ minHeight }) => (minHeight ? minHeight : "95vh")};
    width: ${({ width }) => (width ? width : "")};
    background-color: transparent;
    z-index: 9998;
`;
