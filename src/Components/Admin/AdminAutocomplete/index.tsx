import { useSelector } from "react-redux";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import Urls from "../../../utils/Urls";
import { SelectorInterface } from "../../..";
import { AsyncAutocompleteInterface } from "./AdminAutocomplete";
import { useGetTransferableBatchesQuery } from "../../../Redux/Api/api";

function AdminAutocomplete({
    coachId,
    setBatchName,
}: AsyncAutocompleteInterface) {
    const selector = useSelector((store: SelectorInterface) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const playerId = selector.adminSlice.userProfileDetails._id;

    const reqObject = {
        url: `${Urls.ADMIN_URL}/${Urls.BATCHES}/${Urls.ADMIN_TRANSFERABLES}?coachId=${coachId}&playerId=${playerId}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };

    const { data } = useGetTransferableBatchesQuery(reqObject);
    const options = data?.data || [];

    return (
        <Autocomplete
            disablePortal
            id="combo-box-demo"
            options={options}
            size="small"
            getOptionLabel={(option: any) => option?.batchName}
            sx={{ width: 300, "& *": { textTransform: "capitalize" } }}
            onChange={(event, batch: any) => {
                if (batch) {
                    setBatchName(batch._id);
                } else setBatchName("");
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label="Select batch"
                    sx={{
                        fieldset: {
                            borderRadius: "12px",
                        },
                    }}
                />
            )}
        />
    );
}
export default AdminAutocomplete;
