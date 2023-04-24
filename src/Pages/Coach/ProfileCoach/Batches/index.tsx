import { Suspense, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

import Paths from "../../../../utils/Paths";
import { StyledBatchSection } from "./style";
import { scrollToTop } from "../../../../global";
import Loader from "../../../../Components/Loader";

function Batches() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const url = useLocation();
    const isMyBatchesPage = url.pathname === "/profile/batches";
    const isMyStudentsPage = url.pathname === "/profile/batches/my-students";

    return (
        <StyledBatchSection>
            <header>
                <h1>
                    <span>Hello</span> Dharmendra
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
                        my students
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
