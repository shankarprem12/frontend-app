import { useSelector } from "react-redux";
import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Paths from "../../../../utils/Paths";
import { StyledBatchSection } from "./style";
import { SelectorInterface } from "../../../..";
import { scrollToTop } from "../../../../global";
import Loader from "../../../../Components/Loader";
import ProfileTabination from "../../../../Components/ProfileTabination";

function Batches() {
    useEffect(() => {
        scrollToTop();
    }, []);

    const navigate = useNavigate();
    const url = useLocation();
    const selector = useSelector((store: SelectorInterface) => store);
    const [tabination, setTabination] = useState<string>(
        `${Paths.PROFILE}/${Paths.BATCHES}`
    );

    const data = selector.getUserDetailsSlice.userData;

    useEffect(() => {
        navigate(tabination);
    }, [tabination]);

    useEffect(() => {
        if (url.pathname === `${Paths.PROFILE}/${Paths.BATCHES}`) {
            setTabination(`${Paths.PROFILE}/${Paths.BATCHES}`);
        }
    }, [url.pathname]);

    return (
        <StyledBatchSection backgroundImage={data?.bannerImageUrl}>
            <header>
                <h1>
                    <span>hello</span> {data?.fullName?.split(" ")[0]}
                </h1>
                {/* <div>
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
                </div> */}
            </header>
            <ProfileTabination
                link1={`${Paths.PROFILE}/${Paths.BATCHES}`}
                link2={Paths.STUDENTS}
                addActive1={tabination === `${Paths.PROFILE}/${Paths.BATCHES}`}
                addActive2={tabination === Paths.STUDENTS}
                setTabination={setTabination}
            />
            <section>
                <Suspense fallback={<Loader minHeight="40vh" />}>
                    <Outlet />
                </Suspense>
            </section>
        </StyledBatchSection>
    );
}

export default Batches;
