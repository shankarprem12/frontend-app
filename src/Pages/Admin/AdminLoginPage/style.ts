import styled from "styled-components";
import { borderRadius } from "../Layout/index";

export const loginSectionStyle = {
    backgroundColor: "var(--admin-breadcrumbs)",
    display: "flex",
    // flexDirection:"start",
    // alignItems: "center",
    // justifyContent: "center",
    height: "100vh",
};

export const loginDiv = {
    backgroundColor: "var(--color-third)",
    padding: "2rem",
    width: "30rem",
};

export const paperStyle = {
    // width: "30rem",
    backgroundColor: "var(--color-third)",
    overflow: "hidden",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
};

export const NavarLogoImg = styled.img`
    position: absolute;
    object-fit: contain;
    width: 3.5rem;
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
        :hover {
            background-color: rgb(0 138 181);
        }
    }
`;

export const BackgroundImage = styled.div`
    padding-top: 3rem;
    display: flex;
    flex: 1;
    justify-content: center;
    align-items: center;
    height: 100%;
    > img {
        /* width: 100%; */
        height: 100%;
    }
`;
