import { useEffect, useState } from "react";

function useConvertDateFormat(date: string) {
    const [formattedDate, setDateFormat] = useState<string>("");

    useEffect(() => {
        if (date) {
            const a = date?.split("T")[0].split("-").reverse();
            const newDate = `${a[0] + "/" + a[1] + "/" + a[2]}`;
            setDateFormat(newDate);
        }
    }, [date]);

    return [formattedDate];
}

export default useConvertDateFormat;
