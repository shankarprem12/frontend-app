import { useEffect, useState } from "react";
import { checkFutureDate } from "../global";

function useDateValidate(userDob: string) {
    const [customFieldError, setCustomFieldError] = useState<string>("");

    useEffect(() => {
        if (checkFutureDate(userDob)) {
            setCustomFieldError("* Please provide valid DOB");
        } else {
            setCustomFieldError("");
        }
    });

    return [customFieldError];
}

export default useDateValidate;
