import styled from "styled-components";
import sort_arrow_dark from "../../Assets/sort_arrow_dark.svg";
import sort_arrow_light from "../../Assets/sort_arrow_light.svg";

export const MyStudentsDiv = styled.div<any>`
    margin: auto;
    padding-top: ${({ isAdminPanel }) => (isAdminPanel ? "0" : "2rem")};
    position: ${({ isAdminPanel }) => (isAdminPanel ? "relative" : "")};

    > button#reset-sort {
        padding: ${({ isAdminPanel }) =>
            isAdminPanel ? "5px 15px" : " 5px 10px"};
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        border-radius: 12px;
        background: ${({ isAdminPanel }) =>
            isAdminPanel ? "white" : " var(--color-button-hover)"};
        position: absolute;
        top: ${({ isAdminPanel }) => (isAdminPanel ? "-1.5rem" : "4rem")};
        right: ${({ isAdminPanel }) => (isAdminPanel ? "3%" : "10%")};
        transform: translateY(-100%);
        border: ${({ isAdminPanel }) =>
            isAdminPanel ? "1px solid black" : ""};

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
        padding: 4rem 0.1rem;
    }

    table {
        @media (max-width: 465px) {
            min-height: 13rem;
        }
        #nothing-to-show {
            margin-left: 1rem;
            font-weight: var(--font500);
            font-size: 1.1rem;
        }
        thead {
            color: var(--color-dark-dull);
            th {
                padding: ${({ isAdminPanel }) =>
                    isAdminPanel ? "1rem 1.5rem" : ""};

                &#th-batch-name {
                    text-align: left;
                    padding-left: 3rem;
                }

                &.sort_button_th {
                    position: relative;

                    > button {
                        border-radius: 12px;
                        position: relative;
                        padding: ${({ isAdminPanel }) =>
                            isAdminPanel
                                ? "0 24px 0px 0px"
                                : "10px 25px 10px 12px"};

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
            }
        }

        tbody {
            tr {
                td {
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    padding: ${({ isAdminPanel }) =>
                        isAdminPanel ? "1rem 1.5rem" : ""};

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
                                top: 50%;
                                right: -10px;
                                transform: translateY(-50%);
                            }
                        }
                    }
                    &.payment-status {
                        span {
                            padding: 1px 12px;
                            border-radius: 20px;
                            color: white;
                            text-transform: capitalize;
                        }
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
    }

    > div.pagination {
        display: flex;
        justify-content: flex-end;

        > button {
            text-transform: capitalize;
            background-color: var(--color-table-pagination);
            color: var(--color-table-pagination-button);
            margin: 5px;
            border-radius: 12px;
            padding: 5px 12px;

            &:active {
                background-color: rgb(222 222 222);
            }

            &:disabled {
                background-color: var(--color-four);
                color: var(--color-dull);
                cursor: not-allowed;
            }
            @media (max-width: 465px) {
                padding: 5px 7px;
                margin: 4px;
            }
        }

        span {
            padding: 5px 12px;
            color: var(--color-table-pagination-button);
            background-color: var(--color-table-pagination);
            margin: 5px;
            border-radius: 12px;
            text-transform: capitalize;
        }

        @media (max-width: 465px) {
            justify-content: center;
            margin-top: 2rem;
        }
    }
`;

export const SortingDiv = styled.div<any>`
    position: absolute;
    top: 87%;
    ${({ position }) => position}: 5%;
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
