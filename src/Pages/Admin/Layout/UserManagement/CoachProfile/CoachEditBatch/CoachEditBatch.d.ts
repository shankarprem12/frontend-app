export interface CoachEditBatchPropsInterface {
    open: boolean;
    makeFieldDisabled: boolean;
    shouldCreateNewBatch?: boolean;
    setOpen: (value: any) => void;
    defaultValues: CoachEditBatchDefaultValueInterface;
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
