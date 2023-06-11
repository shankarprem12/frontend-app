export interface HeadCell {
    disablePadding: boolean;
    id: any;
    label: string;
    align: "left" | "center" | "right" | "inherit" | "justify" | undefined;
}

export interface EnhancedTableProps {
    numSelected: number;
    onRequestSort: (
        event: React.MouseEvent<unknown>,
        property: keyof Data
    ) => void;
    onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
    order: Order;
    rowCount: number;
}

export interface EnhancedTableToolbarProps {
    numSelected: number;
    userRole: string;
}

export type Order = "asc" | "desc";
