import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

import { Modal, Box, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import {
    boxDiv,
    boxSpan,
    customStyle,
    typographyH1,
    typographyH2,
    CongratsArticle,
} from "./style";
import Paths from "../../utils/Paths";
import tick from "../../Assets/tick.svg";
import { SelectorInterface } from "../..";
import ButtonCustom from "../ButtonCustom";
import { BATCH_ENROL_MESSAGE } from "../../global";
import { setShowCongratulations } from "../../Redux/Slices/ModalSlice";

function Congratulations() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const selector = useSelector((store: SelectorInterface) => store);
    const showCongratulations = selector.modalSlice.showCongratulations;

    const handleClick = () => {
        dispatch(
            setShowCongratulations({
                show: false,
                content: "",
            })
        );
    };

    const handleClose = () => {
        dispatch(
            setShowCongratulations({
                show: false,
                content: "",
            })
        );
        if (showCongratulations.content === BATCH_ENROL_MESSAGE) {
            navigate(Paths.PROFILE);
        } else navigate(`${Paths.PROFILE}/${Paths.BATCHES}`);
    };

    return (
        <Modal
            open={showCongratulations.show}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={customStyle}>
                <CloseIcon
                    sx={{
                        position: "absolute",
                        top: "12px",
                        right: "12px",
                        cursor: "pointer",
                    }}
                    onClick={handleClose}
                />
                <CongratsArticle>
                    <Box sx={boxDiv}>
                        <Box component="span" sx={boxSpan}>
                            <img
                                src={tick}
                                alt="congratulations"
                                style={{ width: "35px" }}
                            />
                        </Box>
                    </Box>
                    <Typography
                        id="modal-modal-title"
                        component="h1"
                        sx={typographyH1}
                    >
                        congratulations
                    </Typography>
                    <Typography
                        id="modal-modal-title"
                        component="h2"
                        sx={typographyH2}
                    >
                        {showCongratulations.content}
                    </Typography>
                    {showCongratulations.content !== BATCH_ENROL_MESSAGE && (
                        <ButtonCustom
                            type="button"
                            name="CREATE ANOTHER BATCH"
                            padding="10px 30px"
                            disabled={false}
                            applyWidth={false}
                            fontSize="12px"
                            onClick={handleClick}
                        />
                    )}
                </CongratsArticle>
            </Box>
        </Modal>
    );
}

export default Congratulations;
