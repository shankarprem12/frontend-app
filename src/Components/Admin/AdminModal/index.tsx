import { useDispatch, useSelector } from "react-redux";
import { Box, Modal } from "@mui/material";

import { adminModalStyle } from "./style";
import { SelectorInterface } from "../../..";
import { AdminModalInterface } from "./AdminModal";
import { setShowAdminModal } from "../../../Redux/Slices/ModalSlice";

function AdminModal({ children }: AdminModalInterface) {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const open = selector.modalSlice.showAdminModal;

    return (
        <Modal
            open={open}
            onClose={() => dispatch(setShowAdminModal(false))}
            aria-labelledby="admin-modal-title"
            aria-describedby="admin-modal-description"
            disableEnforceFocus={false}
        >
            <Box sx={adminModalStyle}>{children}</Box>
        </Modal>
    );
}

export default AdminModal;
