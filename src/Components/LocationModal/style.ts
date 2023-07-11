import styled from "styled-components";
import searchIcon from "../../Assets/searchIcon.svg";

export const LocationDivCustom = styled.div`
    display: flex;
    height: 50%;
    width: 100%;

    > div:last-child {
        padding: 0 2rem;
        width: 100%;
        display: flex;
        justify-content: center;

        input {
            height: 100%;
            width: 100% !important;
            outline: 0;
            padding-left: 2.5rem !important;
            text-transform: capitalize;
            background: url(${searchIcon}) 10px center no-repeat white;
            background-color: #f2f2f2;
            border: 2px solid #aaa;
        }
    }

    @media (max-width: 465px) {
        height: 60%;

        > div:last-child {
            padding: 0 1rem;
        }
    }
`;

export const boxCustomStyle = {
    position: "absolute",
    top: "40%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    backgroundColor: "var(--color-third)",
    boxShadow: 24,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    outline: "none",
    height: 100,

    "@media (max-width: 465px)": {
        width: 300,
        height: 90,
        backgroundColor: "white",
    },
};
