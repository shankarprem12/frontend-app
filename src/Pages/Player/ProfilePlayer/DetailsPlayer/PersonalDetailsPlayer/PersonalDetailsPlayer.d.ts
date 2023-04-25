export interface PlayerPersonalDetailsInterface {
    fullName: string;
    dob: string;
    gender: string;
    email: string;
    idProof: {
        name: string;
        file: string;
    };
    goals: string;
    pastInjuries: {
        answer: string;
        description: string;
    };
    pastHealthIssues: {
        answer: string;
        description: string;
    };
    vaccination: {
        answer: string;
        file: file | null;
    };
}
