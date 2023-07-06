export interface CoachEditBatchPropsInterface {
    setOpen: (value: any) => void;
    defaultValues: CoachEditBatchDefaultValueInterface;
    shouldCreateNewBatch?: boolean;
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
