export interface MyStudentsTableInterface {
    data: any;
    isError: boolean;
    isLoading: boolean;
    currentPage: number;
    isFetching: boolean;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
    setPlayerNameParam: React.Dispatch<React.SetStateAction<string>>;
    setPlanTypeParam: React.Dispatch<React.SetStateAction<string>>;
    setStatusParam: React.Dispatch<React.SetStateAction<string>>;
}
