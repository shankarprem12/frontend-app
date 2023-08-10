import { lazy } from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

import Paths from "../utils/Paths";
import { SelectorInterface } from "..";
import UserRoles from "../utils/UserRoles";

const Home = lazy(() => import("../Pages/Home"));
const About = lazy(() => import("../Pages/About"));
const Sports = lazy(() => import("../Pages/Sports"));
const Profile = lazy(() => import("../Pages/Profile"));
const PrivacyPolicy = lazy(() => import("../Pages/PrivacyPolicy"));
const PlayerToCoach = lazy(() => import("../Pages/PlayerToCoach"));
const TermsOfServices = lazy(() => import("../Pages/TermsOfServices"));
const Batches = lazy(() => import("../Pages/Coach/ProfileCoach/Batches"));

const DetailsHomeCoach = lazy(
    () => import("../Pages/Coach/ProfileCoach/DetailsCoach/DetailsHomeCoach")
);
const PersonalDetailsCoach = lazy(
    () =>
        import("../Pages/Coach/ProfileCoach/DetailsCoach/PersonalDetailsCoach")
);
const PersonalDetailsPlayer = lazy(
    () =>
        import(
            "../Pages/Player/ProfilePlayer/DetailsPlayer/PersonalDetailsPlayer"
        )
);
const KycDetailsCoach = lazy(
    () => import("../Pages/Coach/ProfileCoach/DetailsCoach/KycDetailsCoach")
);
const DetailsCoach = lazy(
    () => import("../Pages/Coach/ProfileCoach/DetailsCoach")
);
const DetailsPlayer = lazy(
    () => import("../Pages/Player/ProfilePlayer/DetailsPlayer")
);
const MyBatches = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/MyBatch")
);
const MyStudents = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/MyStudents")
);
const CreateBatch = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/CreateBatch")
);

function LoggedInRoute() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === UserRoles.COACH;

    return isCoach ? <CoachRoutes /> : <PlayerRoutes />;
}
export default LoggedInRoute;

const CoachRoutes = () => {
    const CoachRoutes = useRoutes([
        {
            path: "*",
            element: <Navigate replace to={Paths.PROFILE} />,
        },
        {
            path: Paths.TERMS_OF_SERVICES,
            element: <TermsOfServices />,
        },
        {
            path: Paths.PRIVACY_POLICY,
            element: <PrivacyPolicy />,
        },
        {
            path: Paths.ABOUT_US,
            element: <About />,
        },
        {
            path: Paths.PROFILE,
            element: <Profile />,
            children: [
                {
                    path: "",
                    element: <DetailsCoach />,
                    children: [
                        {
                            index: true,
                            element: <DetailsHomeCoach />,
                        },
                        {
                            path: Paths.PERSONAL_DETAILS,
                            element: <PersonalDetailsCoach />,
                        },
                        {
                            path: Paths.KYC_DETAILS,
                            element: <KycDetailsCoach />,
                        },
                    ],
                },
                {
                    path: Paths.BATCHES,
                    element: <Outlet />,
                    children: [
                        {
                            path: "",
                            element: <Batches />,
                            children: [
                                {
                                    index: true,
                                    element: <MyBatches />,
                                },
                                {
                                    path: Paths.STUDENTS,
                                    element: <MyStudents />,
                                },
                            ],
                        },
                        {
                            path: Paths.CREATE_BATCH,
                            element: <CreateBatch />,
                        },
                    ],
                },
            ],
        },
    ]);
    return CoachRoutes;
};

const PlayerRoutes = () => {
    const PlayerRoutes = useRoutes([
        {
            path: "*",
            element: <Navigate replace to="/" />,
        },
        {
            path: "/",
            element: <Outlet />,
            children: [
                {
                    path: "",
                    element: <Home />,
                },
                {
                    path: Paths.ABOUT_US,
                    element: <About />,
                },
                {
                    path: Paths.TERMS_OF_SERVICES,
                    element: <TermsOfServices />,
                },
                {
                    path: Paths.PRIVACY_POLICY,
                    element: <PrivacyPolicy />,
                },
                {
                    path: Paths.SPORTS_COACHES,
                    element: <Outlet />,
                    children: [
                        {
                            path: "",
                            element: <Sports />,
                        },
                        {
                            path: Paths.COACH_PROFILE,
                            element: <PlayerToCoach />,
                        },
                    ],
                },
                {
                    path: Paths.PROFILE,
                    element: <Profile />,
                    children: [
                        {
                            path: "",
                            element: <DetailsPlayer />,
                            children: [
                                {
                                    path: Paths.PERSONAL_DETAILS,
                                    element: <PersonalDetailsPlayer />,
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    ]);
    return PlayerRoutes;
};
