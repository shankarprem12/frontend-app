import { Box, Typography } from "@mui/material";
import { PlayerDetailsInterface } from "./PlayerDetails";
import UserDocsImgContainer from "../../../../../../Components/Admin/UserDocsImgContainer";

function PlayerDetails({ userDetails }: PlayerDetailsInterface) {
    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "2rem",
            }}
        >
            <Box>
                <KeyTypography>Full Name</KeyTypography>
                <ValueTypography>
                    <span style={{ textTransform: "capitalize" }}>
                        {userDetails?.fullName}
                    </span>
                </ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Date of birth</KeyTypography>
                <ValueTypography>
                    {userDetails?.dob?.split("T")[0]}
                </ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Gender</KeyTypography>
                <ValueTypography>{userDetails?.gender}</ValueTypography>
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
                <KeyTypography>Past Injury / Injuries</KeyTypography>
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
                <KeyTypography>Profile status</KeyTypography>
                <ValueTypography>
                    {userDetails?.isProfileComplete ? "complete" : "incomplete"}
                </ValueTypography>
            </Box>
            <Box>
                <KeyTypography>ID Proof type</KeyTypography>
                <ValueTypography>
                    {userDetails?.idProofType || "* not updated yet"}
                </ValueTypography>
            </Box>
            {userDetails?.idProofType && (
                <Box>
                    <KeyTypography>ID Proof</KeyTypography>
                    <ValueTypography>
                        {userDetails?.idProofUrls.length
                            ? userDetails?.idProofUrls.map(
                                  (item: string, index: number) => (
                                      <UserDocsImgContainer
                                          key={index}
                                          item={item}
                                      />
                                  )
                              )
                            : "* not updated yet"}
                    </ValueTypography>
                </Box>
            )}
            {userDetails?.vaccinationStatus?.toLowerCase() === "yes" ? null : (
                <Box>
                    <KeyTypography>Vaccination Status</KeyTypography>
                    <ValueTypography>
                        {userDetails?.vaccinationStatus?.toLowerCase() === "dnd"
                            ? "don't want to disclose"
                            : userDetails?.vaccinationStatus?.toLowerCase() ===
                              "no"
                            ? "Not vaccinated"
                            : "* not updated yet"}
                    </ValueTypography>
                </Box>
            )}
            {userDetails?.vaccinationStatus?.toLowerCase() === "yes" && (
                <Box>
                    <KeyTypography>Vaccination Certificate</KeyTypography>
                    <ValueTypography>
                        {userDetails?.vaccineCertificateUrls.length
                            ? userDetails?.vaccineCertificateUrls.map(
                                  (item: string, index: number) => (
                                      <UserDocsImgContainer
                                          key={index}
                                          item={item}
                                      />
                                  )
                              )
                            : "* not updated yet"}
                    </ValueTypography>
                </Box>
            )}
        </Box>
    );
}

export default PlayerDetails;

const KeyTypography = ({ children }: any) => (
    <Typography sx={{ fontWeight: "var(--font500)" }}>{children}</Typography>
);

const ValueTypography = ({ children, isEmail }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font400)",
            fontSize: "0.9rem",
            textTransform: isEmail ? "" : "capitalize",
            display: "flex",
            gap: "1rem",
        }}
    >
        {children}
    </Typography>
);
