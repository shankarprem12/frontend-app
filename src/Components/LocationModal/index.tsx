import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState, useRef } from "react";
import { Box } from "@mui/material";
import Modal from "@mui/material/Modal";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";

import { SelectorInterface } from "../..";
import { GOOGLE_LOCATION_API_KEY } from "../../global";
import { customStyle } from "../Congratulations/style";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";

function LocationModal() {
    const inputRef = useRef<HTMLInputElement>();
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const showLocation = selector.modalSlice.showLocation;

    const handlePlaceChanged = () => {
        // @ts-ignore
        const [place] = inputRef?.current?.getPlaces();
        if (place) {
            const locationObj = {
                formattedAddress: place.formatted_address,
                latitude: place.geometry.location.lat(),
                longitude: place.geometry.location.lng(),
            };
        }
    };

    // const [isGoogleApiLoaded, setIsGoogleApiLoaded] = useState(false);
    // useEffect(() => {
    //     // @ts-ignore
    //     if (window.google && window.google.maps) {
    //         setIsGoogleApiLoaded(true);
    //     } else {
    //         const script = document.createElement("script");
    //         script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_LOCATION_API_KEY}&libraries=places`;
    //         script.onload = () => setIsGoogleApiLoaded(true);
    //         document.head.appendChild(script);
    //     }
    // }, []);

    return (
        <Modal
            open={showLocation}
            onClose={() => dispatch(setLocationModal(false))}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={customStyle}>
                {/* {isGoogleApiLoaded && ( */}
                <LoadScript
                    googleMapsApiKey={GOOGLE_LOCATION_API_KEY}
                    libraries={["places"]}
                >
                    <StandaloneSearchBox
                        onLoad={(ref) => (inputRef.current = ref)}
                        onPlacesChanged={handlePlaceChanged}
                    >
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter your Location"
                        />
                    </StandaloneSearchBox>
                </LoadScript>
                {/* )} */}
            </Box>
        </Modal>
    );
}

export default LocationModal;
