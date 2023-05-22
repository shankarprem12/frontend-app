import { useSelector } from "react-redux";
import { Suspense, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

import Paths from "../../../../utils/Paths";
import { StyledBatchSection } from "./style";
import { SelectorInterface } from "../../../..";
import { scrollToTop } from "../../../../global";
import Loader from "../../../../Components/Loader";

function Batches() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const url = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);

    const data = selector.getUserDetailsSlice.userData;
    const isMyBatchesPage = url.pathname === "/profile/batches";
    const isMyStudentsPage = url.pathname === "/profile/batches/my-students";

    return (
        <StyledBatchSection>
            <header>
                <h1>
                    <span>Hello</span> {data?.fullName?.split(" ")[0]}
                </h1>
                <div>
                    <Link
                        className={isMyBatchesPage ? "active" : ""}
                        to={Paths.PROFILE + "/" + Paths.BATCHES}
                        replace
                    >
                        my batches
                    </Link>
                    <Link
                        className={isMyStudentsPage ? "active" : ""}
                        to={Paths.STUDENTS}
                        replace
                    >
                        my players
                    </Link>
                </div>
            </header>
            <section>
                <Suspense fallback={<Loader minHeight="40vh" />}>
                    <Outlet />
                </Suspense>
            </section>
        </StyledBatchSection>
    );
}

export default Batches;
