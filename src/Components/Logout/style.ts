import styled from "styled-components";

export const CloseImage = styled.img`
    width: 11px;
    cursor: pointer;
    position: absolute;
    top: 12px;
    right: 12px;
`;

export const LogoutButton = styled.button`
    all: unset;
    background: var(--color-primary);
    text-transform: capitalize;
    color: white;
    cursor: pointer;
    border-radius: 6px;
    font-weight: var(--font300);
    text-align: center;
    width: 120px;
    height: 40px;

    &:hover {
        background-color: rgb(0 138 181);
    }

    &:active {
        background-color: rgb(0 126 164);
    }

    .MuiCircularProgress-indeterminate {
        width: 1.4rem !important;
        height: 1.4rem !important;
    }
`;

export const customStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    boxShadow: 24,
    padding: "30px 0 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    outline: "none",

    "@media (max-width: 780px)": { width: 350 },
};
