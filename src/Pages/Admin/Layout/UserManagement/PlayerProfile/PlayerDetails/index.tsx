import { Box, Chip } from "@mui/material";
import { PlayerDetailsInterface } from "./PlayerDetails";
import useConvertDateFormat from "../../../../../../Hooks/useConvertDateFormat";
import UserDocsImgContainer from "../../../../../../Components/Admin/UserDocsImgContainer";
import {
    KeyTypography,
    ValueTypography,
    ValueTypographyWithDocs,
} from "../../CoachProfile/CoachDetails";

function PlayerDetails({ userDetails }: PlayerDetailsInterface) {
    const [formattedDate] = useConvertDateFormat(userDetails?.dob);

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "2rem",
            }}
        >
            <Box>
                <KeyTypography>Date of birth</KeyTypography>
                <ValueTypography>{formattedDate}</ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Goal</KeyTypography>
                <ValueTypography>
                    {userDetails?.goals || "* not described yet"}
                </ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Email</KeyTypography>
                <ValueTypography isEmail>{userDetails?.email}</ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Past Injuries</KeyTypography>
                <ValueTypography>
                    {userDetails?.injuries
                        ? userDetails?.injuries?.toLowerCase() === "yes"
                            ? userDetails?.injuriesDescription
                            : userDetails?.injuries?.toLowerCase() === "no"
                            ? "no"
                            : "don't want to disclose"
                        : "* not described yet"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Past Health Issues</KeyTypography>
                <ValueTypography>
                    {userDetails?.healthIssues
                        ? userDetails?.healthIssues?.toLowerCase() === "yes"
                            ? userDetails?.healthIssuesDescription
                            : userDetails?.healthIssues?.toLowerCase() === "no"
                            ? "no"
                            : "don't want to disclose"
                        : "* not described yet"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>ID Proof type</KeyTypography>
                <ValueTypography>
                    {userDetails?.idProofType || "* not updated yet"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Profile status</KeyTypography>
                <Chip
                    size="small"
                    variant="outlined"
                    label={
                        userDetails?.isProfileComplete
                            ? "complete"
                            : "incomplete"
                    }
                    color={userDetails?.isProfileComplete ? "success" : "error"}
                    sx={{ textTransform: "capitalize" }}
                />
            </Box>

            <span></span>
            <span></span>
            <span></span>

            {userDetails?.idProofType && (
                <Box>
                    <KeyTypography>ID Proof</KeyTypography>
                    <ValueTypographyWithDocs>
                        {userDetails?.idProofUrls?.length
                            ? userDetails?.idProofUrls.map(
                                  (item: string, index: number) => (
                                      <UserDocsImgContainer
                                          key={index}
                                          item={item}
                                      />
                                  )
                              )
                            : "* not updated yet"}
                    </ValueTypographyWithDocs>
                </Box>
            )}

            {userDetails?.vaccinationStatus?.toLowerCase() === "yes" ? null : (
                <Box>
                    <KeyTypography nowrap>Vaccination Status</KeyTypography>
                    <ValueTypographyWithDocs>
                        {userDetails?.vaccinationStatus?.toLowerCase() === "dnd"
                            ? "don't want to disclose"
                            : userDetails?.vaccinationStatus?.toLowerCase() ===
                              "no"
                            ? "Not vaccinated"
                            : "* not updated yet"}
                    </ValueTypographyWithDocs>
                </Box>
            )}

            {userDetails?.vaccinationStatus?.toLowerCase() === "yes" && (
                <Box>
                    <KeyTypography nowrap>
                        Vaccination Certificate
                    </KeyTypography>
                    <ValueTypographyWithDocs>
                        {userDetails?.vaccineCertificateUrls?.length
                            ? userDetails?.vaccineCertificateUrls.map(
                                  (item: string, index: number) => (
                                      <UserDocsImgContainer
                                          key={index}
                                          item={item}
                                      />
                                  )
                              )
                            : "* not updated yet"}
                    </ValueTypographyWithDocs>
                </Box>
            )}
        </Box>
    );
}

export default PlayerDetails;
