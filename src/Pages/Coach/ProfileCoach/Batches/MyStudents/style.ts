import styled from "styled-components";
import sort_arrow_light from "../../../../../Assets/sort_arrow_light.svg";
import sort_arrow_dark from "../../../../../Assets/sort_arrow_dark.svg";

export const MyStudentsDiv = styled.div<any>`
    padding: 20px;

    table {
        border-collapse: collapse;
        width: 90%;
        margin: auto;
        table-layout: fixed;

        thead {
            color: var(--color-dark-dull);

            th {
                font-weight: var(--font400);
                font-size: 1.1rem;
                padding-bottom: 1.5rem;
                cursor: default;

                &.sort_button_th {
                    position: relative;

                    > button {
                        border-radius: 12px;
                        position: relative;
                        padding: 10px 25px 10px 12px;

                        &:hover {
                            background-color: rgb(249 249 249);
                        }

                        &.sort_player_name {
                            background-color: ${({ showSort }) =>
                                showSort ? "var(--color-button-hover)" : ""};
                            color: ${({ showSort }) =>
                                showSort ? "black" : ""};

                            &::after {
                                content: "";
                                position: absolute;
                                background: ${({ showSort }) =>
                                        showSort
                                            ? `url(${sort_arrow_dark})`
                                            : `url(${sort_arrow_light})`}
                                    no-repeat center;
                                width: 8px;
                                height: 20px;
                                top: 50%;
                                right: 9px;
                                transform: translateY(-50%);
                            }
                        }

                        &.sort_player_join_date {
                            background-color: ${({ showSortJoinDate }) =>
                                showSortJoinDate
                                    ? "var(--color-button-hover)"
                                    : ""};
                            color: ${({ showSortJoinDate }) =>
                                showSortJoinDate ? "black" : ""};
                            &::after {
                                content: "";
                                position: absolute;
                                background: ${({ showSortJoinDate }) =>
                                        showSortJoinDate
                                            ? `url(${sort_arrow_dark})`
                                            : `url(${sort_arrow_light})`}
                                    no-repeat center;
                                width: 8px;
                                height: 20px;
                                top: 50%;
                                right: 9px;
                                transform: translateY(-50%);
                            }
                        }
                    }
                }
            }
        }

        tbody {
            color: black;
            font-size: 14px;
            font-weight: var(--font300);
            letter-spacing: 0.1px;
            cursor: default;

            tr {
                border-bottom: 1px solid var(--color-batch-text);
                text-align: center;
                text-transform: capitalize;

                td {
                    padding: 20px 0;

                    &:nth-child(1) {
                        display: block;
                        width: 105%;

                        > span {
                            display: flex;
                            align-items: center;
                            justify-content: flex-start;
                            width: 100%;
                            gap: 10px;

                            span {
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }

                            img {
                                width: 2.2rem;
                                background: gray;
                                border-radius: 100%;
                            }
                        }
                    }

                    &.payment-status {
                        span {
                            padding: 1px 12px;
                            border-radius: 20px;
                            background: var(--color-payment-paid);
                            color: white;
                        }
                    }
                }

                :hover {
                    background: var(--color-button-hover);
                }
            }
        }
    }
`;

export const SortingDiv = styled.div<any>`
    position: absolute;
    top: 75%;
    ${({ position }) => position}: 10%;
    min-width: max-content;
    background: white;
    z-index: 5;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px;
    border-radius: 12px;
    box-shadow: 0px 4px 20px 5px rgba(0, 0, 0, 0.1);

    button {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        font-size: 14px;
        gap: 10px;
        color: black;
        padding: 5px;
        border-radius: 8px;

        img {
            width: ${({ imgWidth }) => imgWidth};
        }

        &:last-child {
            img {
                transform: rotate(180deg);
            }
        }

        :hover {
            background-color: var(--color-button-hover);
        }
    }
`;
