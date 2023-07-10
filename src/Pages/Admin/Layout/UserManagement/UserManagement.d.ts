export interface HeadCell {
    id: any;
    label: string;
    disablePadding: boolean;
    align: "left" | "center" | "right" | "inherit" | "justify" | undefined;
}

export interface CsvHeaders {
    label: string;
    key: string;
    isPlayer: boolean;
    isCoach: boolean;
}

export interface EnhancedTableProps {
    // rowCount: number;
    // numSelected: number;
    // onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface EnhancedTableToolbarProps {
    userRole: string;
    showExportCsvButton: boolean;
    // numSelected: number;
}
