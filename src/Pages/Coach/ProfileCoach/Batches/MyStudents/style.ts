import styled from "styled-components";

export const MyStudentsDiv = styled.div`
    padding: 20px;

    table {
        border-collapse: collapse;
        width: 90%;
        margin: auto;

        thead {
            color: var(--color-batch-text);

            th {
                font-weight: var(--font400);
                font-size: 1.1rem;
                padding-bottom: 1rem;
            }
        }

        tbody {
            color: white;
            font-size: 14px;
            font-weight: var(--font300);
            letter-spacing: 0.1px;

            tr {
                border-bottom: 1px solid var(--color-batch-text);
                text-align: center;

                td {
                    padding: 20px 0;

                    // &:first-child {
                    //     span.checkbox {
                    //         position: relative;
                    //         display: inline-block;
                    //         cursor: pointer;
                    //         border: 1px solid var(--color-dull);
                    //         border-radius: 2px;
                    //         height: 12px;
                    //         width: 12px;
                    //     }
                    // }

                    // &:nth-child(2) {
                    &:nth-child(1) {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 10px;

                        img {
                            width: 2.2rem;
                        }
                    }

                    &.payment-status {
                        span {
                            padding: 1px 12px;
                            border-radius: 20px;
                            background: var(--color-payment-paid);
                        }
                    }
                }

                :hover {
                    background: var(--color-batch-hover);
                }
            }
        }
    }

    .checkedCheckbox {
        background: red;
        border: 1px solid transparent !important;
        transition: 100ms ease all;

        &::after {
            content: "";
            position: absolute;
            left: 3px;
            bottom: 1px;
            width: 2px;
            height: 8px;
            border: solid white;
            border-width: 0 2px 2px 0;
            -webkit-transform: rotate(45deg);
            -ms-transform: rotate(45deg);
            transform: rotate(45deg);
        }
    }
`;
