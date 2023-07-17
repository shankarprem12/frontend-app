import { useDispatch, useSelector } from "react-redux";
import { Box, Modal } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { SelectorInterface } from "../..";
import UserRoles from "../../utils/UserRoles";
import { batchComponentStyle } from "./style";
import BatchDetailsComponent from "../BatchDetailsComponent";
import { setBatchDetailsModal } from "../../Redux/Slices/ModalSlice";

function BatchModal() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const batchModal = selector.modalSlice.showBatchModal;
    const joiningDate =
        batchModal?.batch?.joiningDate?.split("T")[0].split("-") || "";
    const renewDate =
        batchModal?.batch?.renewDate?.split("T")[0].split("-") || "";

    const handleClose = () =>
        dispatch(setBatchDetailsModal({ show: false, batch: {} }));

    return (
        <Modal
            open={batchModal.show}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={batchComponentStyle}>
                <CloseIcon
                    sx={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        cursor: "pointer",
                    }}
                    onClick={handleClose}
                />
                <BatchDetailsComponent batch={batchModal?.batch}>
                    {selector.authSlice.userType === UserRoles.COACH ? (
                        <footer>
                            <h5 style={{ paddingLeft: "1rem" }}>Fees</h5>
                            <div>
                                <article>
                                    <h6>Monthly</h6>
                                    <div>
                                        <p>
                                            ₹ {batchModal?.batch?.monthlyFee} /
                                        </p>
                                        <p>month</p>
                                    </div>
                                </article>
                                <article>
                                    <h6>Quarterly</h6>
                                    <div>
                                        <p>
                                            ₹ {batchModal?.batch?.quaterlyFee} /
                                        </p>
                                        <p>3 months</p>
                                    </div>
                                </article>
                                <article>
                                    <h6>Half-Yearly</h6>
                                    <div>
                                        <p>
                                            ₹ {batchModal?.batch?.halfYearlyFee}{" "}
                                            /
                                        </p>
                                        <p>6 months</p>
                                    </div>
                                </article>
                            </div>
                        </footer>
                    ) : (
                        <div
                            id="player-my-sessions-footer"
                            style={{ paddingTop: "0" }}
                        >
                            <div>
                                <p>Coach Name</p>
                                <p>{batchModal?.batch?.ownerName?.fullName}</p>
                            </div>
                            <div>
                                <p>Fees</p>
                                <p>₹ {batchModal?.batch?.latestAmountPaid}</p>
                            </div>
                            <div>
                                <p>Joining Date</p>
                                <p>{`${joiningDate[2]}-${joiningDate[1]}-${joiningDate[0]}`}</p>
                            </div>
                            <div>
                                <p>Renew Date</p>
                                <p>{`${renewDate[2]}-${renewDate[1]}-${renewDate[0]}`}</p>
                            </div>
                        </div>
                    )}
                </BatchDetailsComponent>
            </Box>
        </Modal>
    );
}

export default BatchModal;
