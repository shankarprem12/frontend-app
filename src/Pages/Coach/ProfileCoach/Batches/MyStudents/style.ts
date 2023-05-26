import styled from "styled-components";
import sort_arrow_down from "../../../../../Assets/sort_arrow_down.svg";

export const MyStudentsDiv = styled.div`
    padding: 20px;

    table {
        border-collapse: collapse;
        width: 90%;
        margin: auto;

        thead {
            color: var(--color-dark-dull);

            th {
                font-weight: var(--font400);
                font-size: 1.1rem;
                padding-bottom: 2rem;
                cursor: default;

                &.sort_button_th {
                    position: relative;

                    > button {
                        border-radius: 12px;
                        position: relative;
                        padding: 10px 25px 10px 12px;
                        transition: 100ms ease all;

                        &:hover {
                            background-color: rgb(240, 240, 240);
                            color: black;
                        }

                        &::after {
                            content: "";
                            position: absolute;
                            background: url(${sort_arrow_down}) no-repeat center;
                            width: 8px;
                            height: 8px;
                            top: 50%;
                            right: 9px;
                            transform: translateY(-50%);
                        }
                    }
                }

                &:first-child {
                    > button.sort_button {
                        margin-right: -45px;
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

                td {
                    padding: 20px 0;

                    &:nth-child(1) {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 10px;

                        img {
                            width: 2.2rem;
                            background: gray;
                            border-radius: 100%;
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
                    background: rgb(240, 240, 240);
                }
            }
        }
    }
`;

export const SortingDiv = styled.div`
    position: absolute;
    top: 65%;
    left: 20%;
    width: 100%;
    min-width: 250px;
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
            width: 10px;
        }

        &:last-child {
            img {
                transform: rotate(180deg);
            }
        }

        :hover {
            background-color: rgb(240, 240, 240);
        }
    }
`;
