export interface CreateBatchInterface {
    gender: string;
    sportId: string;
    batchName: string;
    ageGroup: string;
    monthlyFee: string;
    quaterlyFee: string;
    halfYearlyFee: string;
    batchStrength: string;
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
    isFormSubmitted: boolean;
    setBatchDayAndTime: (value: any) => void;
    setIsFormSubmitted: (value: any) => void;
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
