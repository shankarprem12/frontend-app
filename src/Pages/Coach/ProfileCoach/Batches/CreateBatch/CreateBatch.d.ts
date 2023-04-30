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

export interface BatchDayAndTimeInterface {
    monday: string[];
    tuesday: string[];
    wednesday: string[];
    thursday: string[];
    friday: string[];
    saturday: string[];
    sunday: string[];
}
