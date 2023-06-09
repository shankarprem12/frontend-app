import styled from "styled-components";

export const loginSectionStyle = {
    backgroundColor: "background.paper",
    flex: "1 1 auto",
    alignItems: "center",
    display: "flex",
    justifyContent: "center",
};

export const loginDiv = {
    maxWidth: 550,
    px: 3,
    py: "100px",
    width: "100%",
};

export const StyledButton = styled.button`
    padding: 5px;
    border-radius: 50%;

    &:hover {
        background-color: #efefef;
    }
`;
