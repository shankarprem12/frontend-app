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
    backgroundColor: "var(--color-third)",
    padding: "3rem 2rem 3rem",
    width: "100%",
};

export const paperStyle = {
    width: "30rem",
    backgroundColor: "white",
    borderRadius,
    overflow: "hidden",
};

export const NavarLogoImg = styled.img`
    position: absolute;
    width: 4.2rem;
    left: 5.25rem;
    top: 0.75rem;
`;

export const StyledForm = styled.form`
    label {
        top: -4px;
    }

    input {
        background-color: white;
        border-radius: 12px;
    }

    > button[type="submit"] {
        font-size: 14px;
        font-weight: var(--font300);
        :hover {
            background-color: rgb(0 138 181);
        }
    }
`;
