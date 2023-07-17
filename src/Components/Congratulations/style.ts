import styled from "styled-components";

export const CongratsArticle = styled.article`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    > button[type="button"] {
        width: max-content;
    }
`;

export const customStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    backgroundColor: "var(--color-third)",
    boxShadow: 24,
    padding: "30px 0 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    outline: "none",

    "@media (max-width: 780px)": { width: "90vw" },
};

export const typographyH1 = {
    fontSize: "1.5rem",
    fontWeight: "var(--font500)",
    marginBottom: "6px",
    textTransform: "capitalize",
    fontFamily: "var(--fontPoppins)",
};

export const typographyH2 = {
    fontSize: "1rem",
    fontWeight: "var(--font500)",
    marginBottom: "2rem",
    fontFamily: "var(--fontPoppins)",

    "@media (max-width: 780px)": { fontSize: "0.9rem", marginBottom: "1.5rem" },
};

export const boxSpan = {
    background: "white",
    width: "70px",
    height: "70px",
    borderRadius: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

export const boxDiv = {
    background: "var(--color-congrats)",
    width: "110px",
    height: "110px",
    borderRadius: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
};
