import React from "react";
import { Provider } from "react-redux";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import App from "./App";
import store from "./Redux/Store/Store";

import LogoutModal from "./Components/Logout";
import LocationModal from "./Components/LocationModal";
import Congratulations from "./Components/Congratulations";
import SnackbarComponent from "./Components/SnackbarComponent";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <BrowserRouter>
            <Provider store={store}>
                <App />
                <LogoutModal />
                <Congratulations />
                <SnackbarComponent />
                <LocationModal />
            </Provider>
        </BrowserRouter>
    </React.StrictMode>
);
