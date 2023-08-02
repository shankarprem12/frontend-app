export interface MyStudentsTableInterface {
    data: any;
    isError: boolean;
    isLoading: boolean;
    children?: JSX.Element | null;
    isFetching: boolean;
    isAdminPanel: boolean;
    setPlayerNameParam: React.Dispatch<React.SetStateAction<string>>;
    setPlanTypeParam: React.Dispatch<React.SetStateAction<string>>;
    setStatusParam: React.Dispatch<React.SetStateAction<string>>;
}
