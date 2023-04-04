export interface RegisterPlayerDefaultValuesType {
    playerFullName: string;
    playerEmail: string;
    playerAddress: string;
    idProof: {
        idProofName: string;
        idProofFile: File | null;
    };
    pastInjuries: File | null;
    healthIssues: string;
    goals: string;
    vaccinationCertificate: File | null;
}
