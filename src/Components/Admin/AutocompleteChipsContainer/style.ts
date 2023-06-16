import styled from "styled-components";
import { autocompleteClasses } from "@mui/material/Autocomplete";
import { Tag } from ".";
import { TagProps } from "./AutocompleteChipsContainer";

export const Root = styled.div`
    color: rgba(0, 0, 0, 0.85);
    font-size: 14px;
`;

export const Label = styled.label`
    padding: 0 0 4px;
    line-height: 1.5;
    display: block;
    color: rgba(0, 0, 0, 0.6);
    font-size: 1rem;
    font-weight: var(--font400);
    margin-bottom: 0;
`;

export const Listbox = styled.ul`
    width: 87%;
    margin: 5px 0 0;
    padding: 0;
    position: absolute;
    list-style: none;
    background-color: white;
    overflow: auto;
    max-height: 250px;
    border-radius: 4px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    z-index: 2;

    & li {
        padding: 5px 12px;
        display: flex;

        & span {
            flex-grow: 1;
            text-transform: capitalize;
        }

        & svg {
            color: transparent;
        }
    }

    & li[aria-selected="true"] {
        background-color: #fafafa;
        font-weight: 600;

        & svg {
            color: #1890ff;
        }
    }

    & li.${autocompleteClasses.focused} {
        background-color: #e6f7ff;
        cursor: pointer;

        & svg {
            color: currentColor;
        }
    }
`;

export const StyledChips = styled(Tag)<TagProps>`
    display: flex;
    align-items: center;
    height: 24px;
    margin: 2px;
    line-height: 22px;
    background-color: #fafafa;
    border: 1px solid #e8e8e8;
    border-radius: 12px;
    box-sizing: content-box;
    padding: 0 4px 0 10px;
    outline: 0;
    overflow: hidden;

    &:focus {
        border-color: #40a9ff;
        background-color: #e6f7ff;
    }

    & span {
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        text-transform: capitalize;
    }

    & svg {
        font-size: 12px;
        cursor: pointer;
        padding: 4px;
    }
`;

export const InputWrapper = styled.div`
    border: 1px solid #d9d9d9;
    background-color: #fff;
    border-radius: 12px;
    padding: 8px 10px;
    display: flex;
    flex-wrap: wrap;
    box-shadow: 0;

    &:hover {
        border-color: black;
    }

    &.focused {
        border-color: var(--admin-mui-primary);
        box-shadow: 0 0 0 1.5px var(--admin-mui-primary);
    }

    & input {
        background-color: #fff;
        color: rgba(0, 0, 0, 0.85);
        height: 30px;
        box-sizing: border-box;
        padding: 4px 6px;
        width: 0;
        min-width: 30px;
        flex-grow: 1;
        border: 0;
        margin: 0;
        outline: 0;
    }
`;
