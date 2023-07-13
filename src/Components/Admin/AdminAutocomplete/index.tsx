import { useSelector } from "react-redux";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import Urls from "../../../utils/Urls";
import { SelectorInterface } from "../../..";
import { AdminAutocompleteInterface } from "./AdminAutocomplete";
import { useGetTransferableBatchesQuery } from "../../../Redux/Api/api";

function AdminAutocomplete({
    coachId,
    setBatchId,
    transferToBatchList,
}: AdminAutocompleteInterface) {
    const selector = useSelector((store: SelectorInterface) => store);

    const userAccessToken = selector.authSlice.userAccessToken;
    const playerId = selector.adminSlice.userProfileDetails._id;

    /* useGetTransferableBatchesQuery() IS CALLED WHEN TRANSFERING PLAYER FROM ONE BATCH TO ANOTHER
     *NOT* WHILE DEACTIVATING BATCH FROM COACH PROFILE */
    const reqObject = {
        url: `${Urls.ADMIN_URL}/${Urls.BATCHES}/${Urls.ADMIN_TRANSFERABLES}?coachId=${coachId}&playerId=${playerId}`,
        headers: {
            Authorization: `Bearer ${userAccessToken}`,
        },
    };

    const { data } = useGetTransferableBatchesQuery(reqObject, {
        skip: !coachId,
    });

    /* WHEN TRANSFERING PLAYER, options = data?.data
       WHEN DEACTIVATING BATCH, options = transferToBatchList */
    const options = data?.data || transferToBatchList || [];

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
                    setBatchId(batch._id);
                } else setBatchId("");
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
