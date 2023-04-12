import { useDispatch } from "react-redux";
import ButtonCustom from "../ButtonCustom";
import { logoutAction } from "../../Redux/Slices/AuthSlice";
import { useNavigate } from "react-router";

function LogoutProfileButton() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("userType");
        localStorage.removeItem("authToken");
        dispatch(logoutAction(""));
        navigate("/");
    };

    return (
        <div>
            <ButtonCustom
                type="button"
                name="Logout"
                padding="10px 20px"
                disabled={false}
                applyWidth={false}
                fontSize="16px"
                onClick={handleLogout}
            />
        </div>
    );
}

export default LogoutProfileButton;
