import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { TimeSlotsToolInterface } from "./TimeSlotsTool";

const TimeSlotsTool = ({ content, time }: TimeSlotsToolInterface) => {
    const [hoursDifference, setHoursDifference] = useState<string>("");

    return (
        <Box sx={{ display: "grid" }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <Typography
                    sx={{
                        textTransform: "capitalize",
                        fontWeight: "var(--font400) !important",
                        marginBottom: "-10px",
                    }}
                >
                    {content?.slice(0, 3)}
                </Typography>

                {time?.map((item: string, index: number) => {
                    function updatedTime(value: string) {
                        const updatedValue =
                            value[1] === ":" ? "0" + value : value;
                        return updatedValue;
                    }

                    function getTwentyFourHourTime(amPmString: string) {
                        const d = new Date("1/1/2013 " + amPmString);
                        const updatedHours =
                            d.getHours() >= 10
                                ? d.getHours()
                                : "0" + d.getHours();
                        const updatedMinutes =
                            d.getMinutes() >= 10
                                ? d.getMinutes()
                                : "0" + d.getMinutes();

                        return updatedHours + ":" + updatedMinutes;
                    }

                    useEffect(() => {
                        const updatedInitialTime: any = item?.split("-");

                        const fetchStartTime = updatedTime(
                            updatedInitialTime[0]
                        );
                        const fetchEndTime = updatedTime(updatedInitialTime[1]);

                        const initialStartTime: any =
                            getTwentyFourHourTime(fetchStartTime);

                        const initialEndTime: any =
                            getTwentyFourHourTime(fetchEndTime);

                        const startTime: any = new Date(
                            `2000-01-01T${initialStartTime}`
                        );
                        const endTime: any = new Date(
                            `2000-01-01T${initialEndTime}`
                        );

                        const timeDifference = endTime - startTime;

                        const updateHoursDifference: any = (
                            timeDifference /
                            (1000 * 60)
                        ).toFixed(2);

                        const finalHours = Math.floor(
                            updateHoursDifference / 60
                        );

                        const finalMinutes =
                            updateHoursDifference % 60 > 10
                                ? updateHoursDifference % 60
                                : "0" + (updateHoursDifference % 60);

                        setHoursDifference(finalHours + ":" + finalMinutes);
                    }, []);

                    return (
                        <Box
                            sx={{
                                border: "1px solid black",
                                borderRadius: "12px",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "flex-start",
                                alignItems: "flex-start",
                                padding: "0.8rem",
                                minHeight: "4.5rem",

                                "@media (max-width:465px)": {
                                    padding: "0.5rem",
                                },
                            }}
                            key={index}
                        >
                            <Typography
                                sx={{
                                    fontWeight: "var(--font400) !important",
                                    fontSize: "0.8rem !important",

                                    "@media(max-width:465px)": {
                                        fontSize: "12px !important",
                                    },
                                }}
                            >
                                {item}
                            </Typography>

                            <Typography
                                sx={{
                                    marginTop: "5px",
                                    fontSize: "12px !important",
                                }}
                            >
                                <AccessTimeIcon
                                    sx={{ width: "1rem", height: "1rem" }}
                                />{" "}
                                {hoursDifference} hr
                            </Typography>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};

export default TimeSlotsTool;
