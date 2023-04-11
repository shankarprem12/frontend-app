import { Suspense } from "react";
import Loader from "./Components/Loader";
import PublicRoutes from "./Routes/PublicRoutes";
import Navbar from "./Components/Navbar";

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Suspense fallback={<Loader />}>
                    <PublicRoutes />
                </Suspense>
            </main>
        </>
    );
}

export default App;
