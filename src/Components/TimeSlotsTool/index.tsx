import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { TimeSlotsToolInterface } from "./TimeSlotsTool";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const TimeSlotsTool = ({ content, time }: TimeSlotsToolInterface) => {
    const [hoursDifference, setHoursDifference] = useState<string>();

    return (
        <Box sx={{ display: "grid" }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <Typography
                    sx={{
                        textTransform: "capitalize",
                        fontWeight: "normal !important",
                    }}
                >
                    {content.slice(0, 3)}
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
                        const finalMinutes = updateHoursDifference % 60;

                        setHoursDifference(finalHours + ":" + finalMinutes);
                    }, []);

                    return (
                        <Box
                            sx={{
                                border: "1px solid black",
                                borderRadius: "12px",
                                display: "flex",
                                justifyContent: "center",
                                alignContent: "center",
                                flexDirection: "column",
                                padding: "1rem",

                                "@media (max-width:465px)": {
                                    padding: "0.5rem",
                                },
                            }}
                            key={index}
                        >
                            <Typography
                                sx={{
                                    fontWeight: "normal !important",
                                    fontSize: "0.8rem !important",

                                    "@media(max-width:465px)": {
                                        fontSize: "12px !important",
                                    },
                                }}
                            >
                                {item}
                            </Typography>

                            <Typography>
                                <AccessTimeIcon sx={{ paddingRight: "10px" }} />{" "}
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
