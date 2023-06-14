export const ifscRegex = /^[\w\W]{11}$/;
export const passwordRegex = /^[\w\W]{8,}$/;
export const accountNoRegex = /^[\w\W]{5,}$/;
export const experienceRegex = /^\d+(\.\d)?$/;
export const min4LettersRegex = /^[\w\W]{4,}$/;
export const min8Max40LetterRegex = /^[\w\W]{8,40}$/;
export const dobRegex =
    /^(0[1-9]|[12][0-9]|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/;
export const emailRegex =
    /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;
