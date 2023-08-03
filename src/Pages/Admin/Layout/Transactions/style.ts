import styled from "styled-components";
import sort_arrow_dark from "../../../../Assets/sort_arrow_dark.svg";
import sort_arrow_light from "../../../../Assets/sort_arrow_light.svg";

export const AllTransactionsDiv = styled.div<any>`
    .sort_button_th {
        position: relative;

        button {
            border-radius: 12px;
            position: relative;
            padding: 0.5rem 1.5rem 0.5rem 0.5rem;

            &:hover {
                background-color: rgb(249 249 249);
            }

            &::after {
                content: "";
                position: absolute;
                width: 8px;
                height: 20px;
                top: 50%;
                right: 9px;
                transform: translateY(-50%);
            }

            &.sort_player_name {
                background-color: ${({ showSortPlayerName }) =>
                    showSortPlayerName ? "var(--color-button-hover)" : ""};
                color: ${({ showSortPlayerName }) =>
                    showSortPlayerName ? "black" : ""};

                &::after {
                    background: ${({ showSortPlayerName }) =>
                            showSortPlayerName
                                ? `url(${sort_arrow_dark})`
                                : `url(${sort_arrow_light})`}
                        no-repeat center;
                }
            }

            &.sort_coach_name {
                background-color: ${({ showSortCoachName }) =>
                    showSortCoachName ? "var(--color-button-hover)" : ""};
                color: ${({ showSortCoachName }) =>
                    showSortCoachName ? "black" : ""};

                &::after {
                    background: ${({ showSortCoachName }) =>
                            showSortCoachName
                                ? `url(${sort_arrow_dark})`
                                : `url(${sort_arrow_light})`}
                        no-repeat center;
                }
            }

            &.sort_batch_name {
                background-color: ${({ showSortBatchName }) =>
                    showSortBatchName ? "var(--color-button-hover)" : ""};
                color: ${({ showSortBatchName }) =>
                    showSortBatchName ? "black" : ""};

                &::after {
                    background: ${({ showSortBatchName }) =>
                            showSortBatchName
                                ? `url(${sort_arrow_dark})`
                                : `url(${sort_arrow_light})`}
                        no-repeat center;
                }
            }

            &.sort_plan_type {
                background-color: ${({ showSortPlanType }) =>
                    showSortPlanType ? "var(--color-button-hover)" : ""};
                color: ${({ showSortPlanType }) =>
                    showSortPlanType ? "black" : ""};
                &::after {
                    background: ${({ showSortPlanType }) =>
                            showSortPlanType
                                ? `url(${sort_arrow_dark})`
                                : `url(${sort_arrow_light})`}
                        no-repeat center;
                }
            }

            &.sort_payment_date {
                background-color: ${({ showSortPaymentDate }) =>
                    showSortPaymentDate ? "var(--color-button-hover)" : ""};
                color: ${({ showSortPaymentDate }) =>
                    showSortPaymentDate ? "black" : ""};
                &::after {
                    background: ${({ showSortPaymentDate }) =>
                            showSortPaymentDate
                                ? `url(${sort_arrow_dark})`
                                : `url(${sort_arrow_light})`}
                        no-repeat center;
                }
            }
        }
    }
`;
