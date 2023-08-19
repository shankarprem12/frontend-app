import { useState } from "react";
import { useSelector } from "react-redux";
import { Box, Container } from "@mui/material";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";

import Urls from "../../../../../utils/Urls";
import { SelectorInterface } from "../../../../..";
import MyStudentsTable from "../../../../../Components/MyStudentsTable";
import { useGetSubscribedPlayersQuery } from "../../../../../Redux/Api/api";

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
        <Container style={{ padding: 0 }}>
            <MyStudentsTable
                data={data}
                isLoading={isLoading}
                isFetching={isFetching}
                isError={isError}
                isAdminPanel={false}
                setPlayerNameParam={setPlayerNameParam}
                setPlanTypeParam={setPlanTypeParam}
                setStatusParam={setStatusParam}
            >
                <Box p={1} className="pagination">
                    <button
                        onClick={() => setCurrentPage(1)}
                        disabled={currentPage === 1}
                    >
                        First
                    </button>

                    <button
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        disabled={currentPage === 1}
                    >
                        <KeyboardArrowLeftIcon />
                    </button>

                    <span>
                        page {currentPage} of {data?.data.totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        disabled={currentPage === data?.data?.totalPages}
                    >
                        <KeyboardArrowRightIcon />
                    </button>

                    <button
                        onClick={() => setCurrentPage(data?.data?.totalPages)}
                        disabled={currentPage === data?.data?.totalPages}
                    >
                        Last
                    </button>
                </Box>
            </MyStudentsTable>
        </Container>
    );
}

export default MyStudents;
