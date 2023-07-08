export const usersCsvHeaders = [
    {
        label: "Name",
        key: "fullName",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Email",
        key: "email",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Gender",
        key: "gender",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Mobile no.",
        key: "registeredNumber",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Date of birth",
        key: "dob",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "ID Proof Type",
        key: "idProofType",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "ID Proof images",
        key: "idProofUrls",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Vaccine Certificate",
        key: "vaccineCertificateUrls",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Profile Image",
        key: "profileImageUrl",
        isPlayer: true,
        isCoach: true,
    },
    {
        label: "Banner Image",
        key: "bannerImageUrl",
        isPlayer: true,
        isCoach: true,
    },

    // ***** PLAYER SPECIFIC DETAILS *****
    {
        label: "Preferred Sports",
        key: "preferredSports",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Goals",
        key: "goals",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Injuries",
        key: "injuries",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Injuries Description",
        key: "injuriesDescription",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Health Issues",
        key: "healthIssues",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Vaccination Status",
        key: "vaccinationStatus",
        isPlayer: true,
        isCoach: false,
    },
    {
        label: "Sessions",
        key: "sessions",
        isPlayer: true,
        isCoach: false,
    },

    // ***** COACH SPECIFIC DETAILS *****
    {
        label: "Sports Experties",
        key: "sportsExperties",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Lraining Locations",
        key: "trainingLocations",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Location",
        key: "location",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Batches",
        key: "batches",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Academic Certificate",
        key: "academicCertificateUrls",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Pan Card",
        key: "panCardUrls",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "Bank Name",
        key: "bankName",
        isPlayer: false,
        isCoach: true,
    },
    {
        label: "UPI id",
        key: "upiId",
        isPlayer: false,
        isCoach: true,
    },
];

export const playerSessionCsvHeaders = [
    {
        label: "Name",
        key: "playerName",
    },
    {
        label: "Batch",
        key: "batchName",
    },
    {
        label: "Valid Till Date",
        key: "validTill",
    },
    {
        label: "Joining Date",
        key: "joiningDate",
    },
    {
        label: "Status",
        key: "status",
    },
    {
        label: "Session Payments",
        key: "sessionPayments",
    },
];

export const coachBatchesCsvHeaders = [
    {
        label: "Batch Name",
        key: "batchName",
    },
    {
        label: "Sport Name",
        key: "sportName",
    },
    {
        label: "Batch Strength",
        key: "batchStrength",
    },
    {
        label: "Current Strength",
        key: "currentStrength",
    },
    {
        label: "Gender",
        key: "gender",
    },
    {
        label: "Min Age",
        key: "minAge",
    },
    {
        label: "Max Age",
        key: "maxAge",
    },
    {
        label: "Monthly Fee",
        key: "monthlyFee",
    },
    {
        label: "Quaterly Fee",
        key: "quaterlyFee",
    },
    {
        label: "Half Yearly Fee",
        key: "halfYearlyFee",
    },
    {
        label: "Time Slots",
        key: "timeSlots",
    },
    {
        label: "Venue",
        key: "venue",
    },
];
