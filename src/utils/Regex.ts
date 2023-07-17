export const passwordRegex = /^.{8,}$/;
export const min4LettersRegex = /^.{4,}$/;
export const accountNoRegex = /^[0-9]{9,18}$/;
export const experienceRegex = /^\d+(\.\d)?$/;
export const min8Max40LetterRegex = /^.{8,40}$/;
export const ifscRegex = /^[a-zA-Z]{4}0[A-Z0-9]{6}$/;
export const UpiIdRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/;
export const safariBrowserRegex = /^((?!chrome|android).)*safari/i;
export const dobRegex =
    /^(0[1-9]|[12]\d|3[01])[- /.](0[1-9]|1[012])[- /.](19|20)\d\d$/;
export const emailRegex =
    /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/;
