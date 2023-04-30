import styled from "styled-components";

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
