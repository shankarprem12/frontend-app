import styled from "styled-components";

export const timePickerStyle = {
    "& > div": { borderRadius: "10px" },
    "& input": { padding: "4px 8px" },
};

export const CustomTimePickerSelect = styled.select`
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    padding: 5px 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-size: 16px;
    color: #333;

    option {
        font-size: 16px;
        background-color: #f2f2f2;
    }

    option:checked {
        background-color: #0080ff;
        color: #fff;
    }
`;
