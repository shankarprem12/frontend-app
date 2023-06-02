import { useDispatch, useSelector } from "react-redux";
import { Box, Modal } from "@mui/material";

import { SelectorInterface } from "../..";
import { batchComponentStyle } from "./style";
import sportLogo from "../../Assets/sportLogo.svg";
import BatchDetailsComponent from "../BatchDetailsComponent";
import { setBatchDetailsModal } from "../../Redux/Slices/ModalSlice";

function BatchModal() {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);

    const batchModal = selector.modalSlice.showBatchModal;

    return (
        <Modal
            open={batchModal.show}
            onClose={() =>
                dispatch(setBatchDetailsModal({ show: false, batch: {} }))
            }
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={batchComponentStyle}>
                <BatchDetailsComponent
                    batch={batchModal.batch}
                    sportLogo={sportLogo}
                >
                    {selector.authSlice.userType === "coach" ? (
                        <footer>
                            <h5 style={{ paddingLeft: "1rem" }}>Fees</h5>
                            <div>
                                <article>
                                    <h6>Monthly</h6>
                                    <div>
                                        <p>₹ {batchModal.batch.monthlyFee} /</p>
                                        <p>month</p>
                                    </div>
                                </article>
                                <article>
                                    <h6>Quarterly</h6>
                                    <div>
                                        <p>
                                            ₹ {batchModal.batch.quaterlyFee} /
                                        </p>
                                        <p>3 months</p>
                                    </div>
                                </article>
                                <article>
                                    <h6>Half-Yearly</h6>
                                    <div>
                                        <p>
                                            ₹ {batchModal.batch.halfYearlyFee} /
                                        </p>
                                        <p>6 months</p>
                                    </div>
                                </article>
                            </div>
                        </footer>
                    ) : (
                        <div style={{ paddingTop: "0", marginTop: "-1rem" }}>
                            <div>
                                <p>Coach</p>
                                <p>********</p>
                            </div>
                            <div>
                                <p>Fees</p>
                                <p>********</p>
                            </div>
                            <div>
                                <p>Joining Date</p>
                                <p>********</p>
                            </div>
                            <div>
                                <p>Renew Date</p>
                                <p>********</p>
                            </div>
                        </div>
                    )}
                </BatchDetailsComponent>
            </Box>
        </Modal>
    );
}

export default BatchModal;
