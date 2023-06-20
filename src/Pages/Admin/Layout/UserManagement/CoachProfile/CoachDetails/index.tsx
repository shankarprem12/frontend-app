import { Box, Typography } from "@mui/material";

function CoachDetails() {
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
                        coach name
                    </span>
                </ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Date of birth</KeyTypography>
                <ValueTypography>10/08/1995</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Gender</KeyTypography>
                <ValueTypography>Male</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Email</KeyTypography>
                <ValueTypography>hello_world@gmail.com</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Covid Vaccination Certificate</KeyTypography>
                <ValueTypography>true</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Academic Certificate</KeyTypography>
                <ValueTypography>true</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Training Locations</KeyTypography>
                <ValueTypography>chips array</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>ID Proof</KeyTypography>
                <ValueTypography>true</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Pan Card</KeyTypography>
                <ValueTypography>true</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Bank Name</KeyTypography>
                <ValueTypography>Kotak Mahindra Bank Ltd.</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Account No.</KeyTypography>
                <ValueTypography>012345678912345</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>IFSC Code</KeyTypography>
                <ValueTypography>KKBK0000181</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>UPI ID</KeyTypography>
                <ValueTypography>hello_world@ybl</ValueTypography>
            </Box>
        </Box>
    );
}

export default CoachDetails;

const KeyTypography = ({ children }: any) => (
    <Typography sx={{ fontWeight: "var(--font500)" }}>{children}</Typography>
);

const ValueTypography = ({ children }: any) => (
    <Typography
        sx={{
            fontWeight: "var(--font400)",
            fontSize: "0.9rem",
        }}
    >
        {children}
    </Typography>
);
