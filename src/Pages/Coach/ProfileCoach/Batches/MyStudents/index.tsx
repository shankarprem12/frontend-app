import { useState } from "react";
import { useSelector } from "react-redux";

import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import { useGetSubscribedPlayersQuery } from "../../../../../Redux/Api/api";

import MyStudentsTable from "../../../../../Components/MyStudentsTable";

const recordsPerPage = 10;

function MyStudents() {
    const selector = useSelector((store: SelectorInterface) => store);

    const [playerNameParam, setPlayerNameParam] = useState<string>("");
    const [planTypeParam, setPlanTypeParam] = useState<string>("");
    const [statusParam, setStatusParam] = useState<string>("");
    const [currentPage, setCurrentPage] = useState<number>(1);

    const userAccessToken = selector.authSlice.userAccessToken;

    const reqObject = {
        url: `${Urls.GET_SUBSCRIBED_PLAYERS}?${playerNameParam}${planTypeParam}${statusParam}&recordsPerPage=${recordsPerPage}&page=${currentPage}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };
    const { data, isLoading, isFetching, isError } =
        useGetSubscribedPlayersQuery(reqObject);

    return (
        <MyStudentsTable
            data={data}
            isLoading={isLoading}
            isFetching={isFetching}
            isError={isError}
            setCurrentPage={setCurrentPage}
            currentPage={currentPage}
            setPlayerNameParam={setPlayerNameParam}
            setPlanTypeParam={setPlanTypeParam}
            setStatusParam={setStatusParam}
        />
    );
}

export default MyStudents;
