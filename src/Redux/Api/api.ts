import { createApi } from "@reduxjs/toolkit/query/react";
import { apiRoot, baseQueryWithReAuth } from "../../global";

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReAuth,
    tagTypes: [
        "getBatch",
        "getPlayerSession",
        "getUserDataModule",
        "getAllUsersAdminPanel",
        "getUserDetailsInAdminPanel",
    ],

    endpoints: (builder) => ({
        // USED FOR USERS AND ADMIN
        userSignUpAndLogin: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                body: data.body,
                headers: data.headers,
            }),
        }),

        // USED FOR USERS AND ADMIN
        userLogOut: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
            }),
        }),

        getAllSports: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
        }),

        getAcademies: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
        }),

        getBatchesByCoachId: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
            providesTags: ["getBatch"],
        }),

        getCoachBySportId: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
        }),

        getCoachByCoachId: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
        }),

        registerPlayer: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
        }),

        getUserDetails: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
                headers: data.headers,
            }),
            providesTags: ["getUserDataModule"],
        }),

        updateCoachProfile: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        updateCoachKyc: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        updatePlayerProfile: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        createBatch: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getBatch"],
        }),

        updateProfilePic: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        searchUserOrSport: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
            }),
        }),

        getPlayerSessions: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
            providesTags: ["getPlayerSession"],
        }),

        createOrderForRazorpay: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        getSubscribedPlayers: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        sendOrderResponse: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        // USED FOR ADMIN
        getAllUsers: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
            providesTags: ["getAllUsersAdminPanel"],
        }),

        getSingleUserDetails: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
            providesTags: ["getUserDetailsInAdminPanel"],
        }),

        updateUserFromAdmin: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDetailsInAdminPanel"],
        }),

        getTransferableBatches: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        transferPlayer: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDetailsInAdminPanel"],
        }),

        getBatchesForAdmin: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        updateBatchFromAdmin: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDetailsInAdminPanel"],
        }),

        blacklistUser: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getAllUsersAdminPanel"],
        }),

        deactivateBatch: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDetailsInAdminPanel"],
        }),

        getUserCsvData: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
                headers: data.headers,
            }),
        }),
    }),
});

export const {
    useUserLogOutMutation,
    useUserSignUpAndLoginMutation,
    useGetAllSportsQuery,
    useRegisterPlayerMutation,
    useGetUserDetailsQuery,
    useUpdateCoachProfileMutation,
    useUpdateCoachKycMutation,
    useUpdatePlayerProfileMutation,
    useCreateBatchMutation,
    useGetAcademiesQuery,
    useGetBatchesByCoachIdQuery,
    useGetCoachBySportIdQuery,
    useUpdateProfilePicMutation,
    useSearchUserOrSportMutation,
    useGetPlayerSessionsQuery,
    useCreateOrderForRazorpayMutation,
    useGetSubscribedPlayersQuery,
    useGetCoachByCoachIdQuery,
    useSendOrderResponseMutation,
    useGetAllUsersQuery,
    useGetSingleUserDetailsQuery,
    useUpdateUserFromAdminMutation,
    useGetTransferableBatchesQuery,
    useTransferPlayerMutation,
    useGetBatchesForAdminQuery,
    useUpdateBatchFromAdminMutation,
    useBlacklistUserMutation,
    useDeactivateBatchMutation,
    useGetUserCsvDataMutation,
} = api;
