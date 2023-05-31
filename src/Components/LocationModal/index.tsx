import { useRef, useState, useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router";
import { Box } from "@mui/material";
import Modal from "@mui/material/Modal";
import { LoadScript, StandaloneSearchBox } from "@react-google-maps/api";

import Paths from "../../utils/Paths";
import { SelectorInterface } from "../..";
import { GOOGLE_LOCATION_API_KEY } from "../../global";
import { LocationDivCustom, boxCustomStyle } from "./style";
import { setLocationModal } from "../../Redux/Slices/ModalSlice";
import { setUserLocation } from "../../Redux/Slices/GetUserDetails";

const placeLibraries = ["places"];

function LocationModal() {
    const dispatch = useDispatch();
    const url = useLocation();
    const inputRef = useRef<HTMLInputElement>();
    const selector = useSelector((store: SelectorInterface) => store);

    const showLocation = selector.modalSlice.showLocation;
    const [value, setValue] = useState<string>("");

    const handlePlaceChanged = () => {
        // @ts-ignore
        const [place] = inputRef?.current?.getPlaces();
        if (place) {
            const locationObj = {
                formattedAddress: place.formatted_address,
                lat: place.geometry.location.lat(),
                long: place.geometry.location.lng(),
            };
            dispatch(setUserLocation(locationObj));
            setTimeout(() => {
                dispatch(setLocationModal(false));
            }, 1000);
        }
    };

    const elements: any = document.querySelectorAll("body .pac-container");
    const lastElement = elements[elements.length - 1];
    const secondLastElement = elements[elements.length - 2];

    useLayoutEffect(() => {
        if (url.pathname !== Paths.REGISTRATION) {
            if (lastElement && secondLastElement) {
                lastElement.classList.add("pac-custom-style");
                secondLastElement.classList.add("pac-custom-style");

                // for (
                //     let i = 0;
                //     i < lastElement.getElementsByClassName("pac-item").length;
                //     i++
                // ) {
                //     const element =
                //         lastElement.getElementsByClassName("pac-item")[i];
                //     element.classList.add("pac-custom-span");
                // }

                // for (
                //     let i = 0;
                //     i <
                //     secondLastElement.getElementsByClassName("pac-item").length;
                //     i++
                // ) {
                //     const element =
                //         secondLastElement.getElementsByClassName("pac-item")[i];
                //     element.classList.add("pac-custom-span");
                // }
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
                    <LoadScript
                        googleMapsApiKey={GOOGLE_LOCATION_API_KEY}
                        // @ts-ignore
                        libraries={placeLibraries}
                    >
                        <StandaloneSearchBox
                            onLoad={(ref) => {
                                inputRef.current = ref;
                            }}
                            onPlacesChanged={handlePlaceChanged}
                        >
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter your Location"
                                autoFocus
                                onChange={(e: any) => setValue(e.target.value)}
                                onClick={() => setValue(String(Math.random()))}
                            />
                        </StandaloneSearchBox>
                    </LoadScript>
                </LocationDivCustom>
            </Box>
        </Modal>
    );
}

export default LocationModal;
