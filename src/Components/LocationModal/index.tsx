import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router";
import { Box } from "@mui/material";
import Modal from "@mui/material/Modal";
import { useJsApiLoader, Autocomplete } from "@react-google-maps/api";

import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import { GOOGLE_LOCATION_API_KEY } from "../../global";
import { LocationDivCustom, boxCustomStyle } from "./style";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";
import { setUserLocation } from "../../Redux/Slices/GetUserDetails";

const placeLibraries: any = ["places"];

function LocationModal() {
    const dispatch = useDispatch();
    const url = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const showLocation = selector.modalSlice.showLocation;
    const [value, setValue] = useState<string>("");
    const [autoComplete, setAutoComplete] = useState<any>(null);

    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: GOOGLE_LOCATION_API_KEY,
        libraries: placeLibraries,
    });

    const onLoad = (map: any) => {
        setAutoComplete(map);
    };

    const handlePlaceChanged = () => {
        if (!autoComplete) return;

        const place = autoComplete.getPlace();
        if (place) {
            const locationObj = {
                formattedAddress: place.formatted_address,
                lat: place.geometry.location.lat(),
                long: place.geometry.location.lng(),
            };
            dispatch(setUserLocation(locationObj));
            setTimeout(() => {
                dispatch(setLocationModal(false));
            }, 300);
        }
    };

    const elements: any = document.querySelectorAll("body .pac-container");
    const lastElement = elements[elements.length - 1];

    useEffect(() => {
        if (url.pathname !== Paths.REGISTRATION) {
            if (lastElement) {
                lastElement.classList.add("pac-custom-style");
            }
        }
    }, [value]);

    return (
        <Modal
            open={showLocation}
            onClose={() => dispatch(setLocationModal(false))}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={boxCustomStyle}>
                <LocationDivCustom>
                    {isLoaded ? (
                        <Autocomplete
                            onPlaceChanged={handlePlaceChanged}
                            onLoad={onLoad}
                        >
                            <input
                                autoFocus
                                type="text"
                                className="form-control"
                                placeholder="Enter your Location"
                                onChange={(e: any) => setValue(e.target.value)}
                                onClick={() => setValue(String(Math.random()))}
                            />
                        </Autocomplete>
                    ) : (
                        "Loading..."
                    )}
                </LocationDivCustom>
            </Box>
        </Modal>
    );
}

export default LocationModal;
