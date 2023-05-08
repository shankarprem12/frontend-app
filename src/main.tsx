import React from "react";
import { Provider } from "react-redux";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import store from "./Redux/Store/Store";
import App from "./App";
import "./index.css";
import LogoutModal from "./Components/Logout";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <BrowserRouter>
            <Provider store={store}>
                <App />
                <LogoutModal />
            </Provider>
        </BrowserRouter>
    </React.StrictMode>
);
