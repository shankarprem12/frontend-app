import Home from "./Pages/Home";
import Welcome from "./Pages/Welcome";
import Navbar from "./Components/Navbar";
import SignUpPhone from "./Pages/SignUp/SignUpPhone";
import SignUpOtp from "./Pages/SignUp/SignUpOtp";
import RegisterPlayer from "./Pages/Player/RegisterPlayer";

function App() {
    return (
        <>
            <Navbar />
            <main>
                {/* <Home /> */}
                {/* <Welcome /> */}
                <SignUpPhone />
                {/* <SignUpOtp /> */}
                <RegisterPlayer />
            </main>
        </>
    );
}

export default App;
