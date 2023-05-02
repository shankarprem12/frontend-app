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

export interface BatchDayInterface {
    day: string;
    batchDayAndTime: any;
    setBatchDayAndTime: (value: any) => void;
}

export interface BatchTimeInterface {
    id: string;
    day: string;
    batchDayAndTime: any;
    timeSlotsArray: string[];
    setBatchDayAndTime: (value: any) => void;
    handleDeleteTimeSlot: (value: string) => void;
}

export interface BatchTimeDivStyledInterface {
    am: string;
    pm: string;
    error?: string;
}
