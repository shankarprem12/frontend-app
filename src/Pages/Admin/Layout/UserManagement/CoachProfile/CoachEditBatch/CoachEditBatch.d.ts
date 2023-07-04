export interface CoachEditBatchPropsInterface {
    defaultValues: any;
}

export interface BatchDaysPropsInterface {
    dayFields: any;
    dayName: string;
    control: Control<TFieldValues, TContext>;
}

export interface BatchTimePropsInterface {
    index: number;
    dayName: string;
    control: Control<TFieldValues, TContext>;
}
