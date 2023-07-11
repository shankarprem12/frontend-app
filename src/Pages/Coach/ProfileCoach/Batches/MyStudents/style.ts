import styled from "styled-components";
import sort_arrow_dark from "../../../../../Assets/sort_arrow_dark.svg";
import sort_arrow_light from "../../../../../Assets/sort_arrow_light.svg";

export const MyStudentsDiv = styled.div<any>`
    /* min-width: 1000px;
    max-width: 1200px;
    position: relative; */
    margin: auto;
    padding-top: 2rem;

    > button#reset-sort {
        padding: 5px 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        border-radius: 12px;
        background: var(--color-button-hover);
        position: absolute;
        top: 4rem;
        right: 10%;
        transform: translateY(-100%);

        img {
            width: 1rem;
            animation: ${({ rotateImage }) =>
                rotateImage && "rotate 1s infinite linear"};
        }

        &:active {
            background-color: rgb(222 222 222);
        }
    }

    @media (max-width: 465px) {
        overflow-x: scroll;
        padding-top: 4rem;
    }

    table {
        border-collapse: collapse;
        width: 100%;
        margin: auto;

        span#nothing-to-show {
            margin-left: 12px;
        }

        tr {
            display: grid;
            grid-template-columns: 1.1fr 1.5fr 1fr 1fr 1fr 1fr 1fr;
            align-items: center;
        }

        td {
            max-width: 150px;
            white-space: nowrap;
        }

        thead {
            color: var(--color-dark-dull);

            th {
                font-weight: var(--font400);
                font-size: 1.1rem;
                padding-bottom: 1.5rem;
                white-space: nowrap;
                cursor: default;

                &#th-batch-name {
                    text-align: left;
                    padding-left: 3rem;
                }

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
                            background-color: ${({ showSortPlayerName }) =>
                                showSortPlayerName
                                    ? "var(--color-button-hover)"
                                    : ""};
                            color: ${({ showSortPlayerName }) =>
                                showSortPlayerName ? "black" : ""};
                            &::after {
                                content: "";
                                position: absolute;
                                background: ${({ showSortPlayerName }) =>
                                        showSortPlayerName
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

                        &.sort_plan_type {
                            background-color: ${({ showSortPlanType }) =>
                                showSortPlanType
                                    ? "var(--color-button-hover)"
                                    : ""};
                            color: ${({ showSortPlanType }) =>
                                showSortPlanType ? "black" : ""};
                            &::after {
                                content: "";
                                position: absolute;
                                background: ${({ showSortPlanType }) =>
                                        showSortPlanType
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

                        &.sort_status {
                            background-color: ${({ showSortStatus }) =>
                                showSortStatus
                                    ? "var(--color-button-hover)"
                                    : ""};
                            color: ${({ showSortStatus }) =>
                                showSortStatus ? "black" : ""};
                            &::after {
                                content: "";
                                position: absolute;
                                background: ${({ showSortStatus }) =>
                                        showSortStatus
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

                /* @media (max-width: 465px) {
                    border: 1px solid red;
                } */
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
                        > span {
                            display: flex;
                            align-items: center;
                            justify-content: flex-start;
                            width: 100%;
                            gap: 10px;
                            position: relative;

                            span#player-name {
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }

                            span#is-new-member {
                                height: 7px;
                                width: 7px;
                                border-radius: 50%;
                                background-color: var(--color-payment-paid);
                                position: absolute;
                                top: 50%;
                                right: -10px;
                                transform: translateY(-50%);
                            }

                            img {
                                width: 2.2rem;
                                height: 2.2rem;
                                object-fit: cover;
                                background: gray;
                                border-radius: 100%;
                            }
                        }
                    }

                    &:nth-child(2) {
                        text-align: left;
                        padding-left: 3rem;

                        > span {
                            display: inline-block;
                            text-overflow: ellipsis;
                            width: 150px;
                            white-space: nowrap;
                            overflow: hidden;
                        }
                    }

                    &.payment-status {
                        span {
                            padding: 1px 12px;
                            border-radius: 20px;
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

    @keyframes rotate {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
`;

export const SortingDiv = styled.div<any>`
    position: absolute;
    top: 75%;
    ${({ position }) => position}: 8%;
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

        span#active_span {
            height: 10px;
            width: 10px;
            background-color: var(--color-payment-paid);
            border-radius: 50%;
        }

        span#inactive_span {
            height: 10px;
            width: 10px;
            background-color: var(--color-payment-unpaid);
            border-radius: 50%;
        }

        span#both_span {
            height: 10px;
            width: 10px;
            background-color: var(--color-primary);
            border-radius: 50%;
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
