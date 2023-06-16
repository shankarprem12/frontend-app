import { Box, Typography } from "@mui/material";

function PlayerDetails() {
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
                        player name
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
                <KeyTypography>Goal</KeyTypography>
                <ValueTypography>Lorem, ipsum dolor sit amet</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Email</KeyTypography>
                <ValueTypography>hello_world@gmail.com</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Past Injury / Injuries</KeyTypography>
                <ValueTypography>Hello world I am not injured.</ValueTypography>
            </Box>
            <Box>
                <KeyTypography>Past Health Issues</KeyTypography>
                <ValueTypography>
                    Hello world I don't have any health issue.
                </ValueTypography>
            </Box>
        </Box>
    );
}

export default PlayerDetails;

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
