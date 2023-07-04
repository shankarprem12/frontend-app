export interface CoachBatchesTableInterface {
    batches: any[];
}

export interface CoachEditBatchDefaultValueInterface {
    batchId: string;
    batchName: string;
    gender: string;
    minAge: number;
    maxAge: number;
    sportId: string;
    batchStrength: number;
    venue: string;
    monthlyFee: number;
    quaterlyFee: number;
    halfYearlyFee: number;
    timeSlots: any[];
}
