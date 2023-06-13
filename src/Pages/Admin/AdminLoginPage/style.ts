import styled from "styled-components";
import { borderRadius } from "../Layout/index";

export const loginSectionStyle = {
    backgroundColor: "var(--admin-breadcrumbs)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
};

export const loginDiv = {
    padding: "4rem",
    width: "100%",
};

export const paperStyle = {
    width: "45%",
    backgroundColor: "white",
    borderRadius,
    overflow: "hidden",
};

export const StyledForm = styled.form`
    label {
        top: -4px;
    }
`;
