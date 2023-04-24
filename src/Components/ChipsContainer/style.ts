import styled from "styled-components";

export const ChipsStyledDiv = styled.div`
    display: flex;
    flex-direction: row !important;
    flex-wrap: wrap;
    column-gap: 10px;
    max-height: 80px;
    overflow-y: auto;

    span {
        font-size: 14px;
        font-weight: var(--font400);
        border: 1px solid var(--color-input-border);
        border-radius: 12px;
        padding: 5px 15px;
        display: flex;
        align-items: center;
        gap: 12px;
        background-color: white;

        img {
            width: 10px;
            cursor: pointer;
        }
    }

    ::-webkit-scrollbar {
        width: 5px;
        background: var(--color-congrats);
        border-radius: 12px;
    }
    ::-webkit-scrollbar-thumb {
        background: #888;
        border-radius: 12px;
    }
`;
