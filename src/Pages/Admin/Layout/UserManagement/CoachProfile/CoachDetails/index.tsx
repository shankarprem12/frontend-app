import { Box, Chip, Typography } from "@mui/material";
import { CoachDetailsInterface } from "./CoachDetails";
import useConvertDateFormat from "../../../../../../Hooks/useConvertDateFormat";
import UserDocsImgContainer from "../../../../../../Components/Admin/UserDocsImgContainer";

function CoachDetails({ userDetails }: CoachDetailsInterface) {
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
                <KeyTypography>Full Name</KeyTypography>
                <ValueTypography>
                    <span style={{ textTransform: "capitalize" }}>
                        {userDetails?.fullName}
                    </span>
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Date of birth</KeyTypography>
                <ValueTypography>{formattedDate}</ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Gender</KeyTypography>
                <ValueTypography>{userDetails?.gender}</ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Email</KeyTypography>
                <ValueTypography isEmail>{userDetails?.email}</ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Training Locations</KeyTypography>
                <ValueTypography col>
                    {userDetails?.trainingLocations?.length
                        ? userDetails?.trainingLocations.map(
                              (item: any, index: number) => (
                                  <span key={index}>&#x2022; {item.title}</span>
                              )
                          )
                        : "* not updated yet"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Bank Name</KeyTypography>
                <ValueTypography>
                    {userDetails?.bankName === "None"
                        ? "* not updated"
                        : userDetails?.bankName || "* not updated"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Account No.</KeyTypography>
                <ValueTypography>
                    {userDetails?.accountNumber || "* not updated"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>IFSC Code</KeyTypography>
                <ValueTypography>
                    {userDetails?.ifscCode || "* not updated"}
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>UPI ID</KeyTypography>
                <ValueTypography isEmail>
                    {userDetails?.upiId || "* not updated"}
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

            <Box>
                <KeyTypography nowrap>Vaccination Certificate</KeyTypography>
                <ValueTypography>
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
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Academic Certificate</KeyTypography>
                <ValueTypography>
                    {userDetails?.academicCertificateUrls?.length
                        ? userDetails?.academicCertificateUrls.map(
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

            <Box>
                <KeyTypography>ID Proof</KeyTypography>
                <ValueTypography>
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
                </ValueTypography>
            </Box>

            <Box>
                <KeyTypography>Pan Card</KeyTypography>
                <ValueTypography>
                    {userDetails?.panCardUrls?.length
                        ? userDetails?.panCardUrls.map(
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
        </Box>
    );
}

export default CoachDetails;

export const KeyTypography = ({ children, nowrap }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font500)",
            whiteSpace: nowrap ? "nowrap" : "",
        }}
    >
        {children}
    </Typography>
);

export const ValueTypography = ({ children, col, isEmail }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font400)",
            fontSize: "0.9rem",
            textTransform: isEmail ? "" : "capitalize",
            display: "flex",
            flexDirection: col ? "column" : "row",
            gap: col ? 0 : "1rem",
        }}
    >
        {children}
    </Typography>
);
