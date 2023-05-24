export interface KycCoachInterface {
    idProofType?: string;
    idProofs?: string | File;
    upiId?: string;
    ifscCode?: string;
    bankName?: string;
    accountNumber?: string;
    panCard?: string | File;
}
