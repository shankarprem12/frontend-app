import { lazy, useEffect, useState } from "react";

const AuthOtp = lazy(() => import("./AuthOtp"));
const AuthPhone = lazy(() => import("./AuthPhone"));

function Auth() {
    const [isNumberEntered, setIsNumberEntered] = useState<boolean>(false);

    useEffect(() => {
        setIsNumberEntered(false);
    }, []);

    return isNumberEntered ? (
        <AuthOtp setIsNumberEntered={setIsNumberEntered} />
    ) : (
        <AuthPhone setIsNumberEntered={setIsNumberEntered} />
    );
}

export default Auth;
