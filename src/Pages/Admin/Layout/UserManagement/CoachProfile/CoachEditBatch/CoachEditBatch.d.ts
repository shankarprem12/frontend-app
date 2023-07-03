export interface CoachEditBatchPropsInterface {
    defaultValues: any;
}

export interface BatchDaysPropsInterface {
    register: UseFormRegister<TFieldValues>;
    dayFields: any;
    dayName: string;
}

export interface BatchTimePropsInterface {
    register: UseFormRegister<TFieldValues>;
    index: number;
    dayName: string;
}
