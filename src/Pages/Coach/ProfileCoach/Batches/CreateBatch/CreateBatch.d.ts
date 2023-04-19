export interface CreateBatchInterface {
    batchName: string;
    gender: string;
    ageGroup: string;
    sports: string;
    venue: string;
    fees: {
        monthly: string;
        quarterly: string;
        halfYearly: string;
    };
}
