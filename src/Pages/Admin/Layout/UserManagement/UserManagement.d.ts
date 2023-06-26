export interface HeadCell {
    id: any;
    label: string;
    disablePadding: boolean;
    align: "left" | "center" | "right" | "inherit" | "justify" | undefined;
}

export interface EnhancedTableProps {
    // rowCount: number;
    // numSelected: number;
    // onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface EnhancedTableToolbarProps {
    userRole: string;
    // numSelected: number;
}
