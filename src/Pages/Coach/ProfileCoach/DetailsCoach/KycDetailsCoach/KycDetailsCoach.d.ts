export interface KycCoachInterface {
    coachIdProof: {
        idProofName: string;
        idProofFile: null | File;
    };
    coachUpiId: string;
    coachIfscCode: string;
    coachBankName: string;
    coachAccountNumber: string;
    coachPanCard: null | File;
    coachVaccinationCertificate: null | File;
}
