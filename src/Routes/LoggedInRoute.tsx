import { lazy } from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

import Paths from "../utils/Paths";
import { SelectorInterface } from "..";

const Home = lazy(() => import("../Pages/Home"));
const About = lazy(() => import("../Pages/About"));
const Sports = lazy(() => import("../Pages/Sports"));
const Profile = lazy(() => import("../Pages/Profile"));
const Details = lazy(() => import("../Pages/Details"));
const HowItWorks = lazy(() => import("../Pages/HowItWorks"));
const PlayerToCoach = lazy(() => import("../Pages/PlayerToCoach"));
const KycDetails = lazy(() => import("../Pages/Details/KycDetails"));
const DetailsHome = lazy(() => import("../Pages/Details/DetailsHome"));
const Batches = lazy(() => import("../Pages/Coach/ProfileCoach/Batches"));
const AboutCoach = lazy(() => import("../Pages/PlayerToCoach/AboutCoach"));
const PersonalDetails = lazy(() => import("../Pages/Details/PersonalDetails"));
const CoachBatches = lazy(() => import("../Pages/PlayerToCoach/CoachBatches"));
const BatchDetails = lazy(() => import("../Pages/PlayerToCoach/BatchDetails"));
const MyBatches = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/MyBatch")
);
const MyStudents = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/MyStudents")
);
const CreateBatch = lazy(
    () => import("../Pages/Coach/ProfileCoach/Batches/CreateBatch")
);
const MySession = lazy(
    () => import("../Pages/Player/ProfilePlayer/DetailsPlayer/MySession")
);

function LoggedInRoute() {
    const selector = useSelector((store: SelectorInterface) => store);
    const isCoach = selector.authSlice.userType === "coach";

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
            path: Paths.PROFILE,
            element: <Profile />,
            children: [
                {
                    path: "",
                    element: <Details />,
                    children: [
                        {
                            index: true,
                            element: <DetailsHome />,
                        },
                        {
                            path: Paths.PERSONAL_DETAILS,
                            element: <PersonalDetails />,
                        },
                        {
                            path: Paths.KYC_DETAILS,
                            element: <KycDetails />,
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
                    path: Paths.HOW_IT_WORKS,
                    element: <HowItWorks />,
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
                            children: [
                                {
                                    index: true,
                                    element: <AboutCoach />,
                                },
                                {
                                    path: Paths.COACH_BATCHES,
                                    element: <Outlet />,
                                    children: [
                                        {
                                            index: true,
                                            element: <CoachBatches />,
                                        },
                                        {
                                            path: Paths.BATCH_DETAILS,
                                            element: <BatchDetails />,
                                        },
                                    ],
                                },
                            ],
                        },
                    ],
                },
                {
                    path: Paths.PROFILE,
                    element: <Profile />,
                    children: [
                        {
                            path: "",
                            element: <Details />,
                            children: [
                                {
                                    index: true,
                                    element: <DetailsHome />,
                                },
                                {
                                    path: Paths.PERSONAL_DETAILS,
                                    element: <PersonalDetails />,
                                },
                                {
                                    path: Paths.KYC_DETAILS,
                                    element: <KycDetails />,
                                },
                                {
                                    path: Paths.MY_SESSION,
                                    element: <MySession />,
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
