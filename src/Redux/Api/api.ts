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
        // ********** ALL QUERIES **********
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

        getUserDetails: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
                headers: data.headers,
            }),
            providesTags: ["getUserDataModule"],
        }),

        getSubscribedPlayers: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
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

        getBatchesForAdmin: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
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

        getTransferableBatches: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        getPlayersOfBatches: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        getDashboardDetails: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        getAdminTransactions: builder.query<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                headers: data.headers,
                method: "GET",
            }),
        }),

        // ********** ALL MUTATIONS **********

        registerPlayer: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
        }),

        checkIsUserRegistered: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "GET",
                headers: data.headers,
            }),
        }),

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

        createOrderForRazorpay: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: ["getUserDataModule"],
        }),

        // sendOrderResponse: builder.mutation<any, any>({
        //     query: (data: any) => ({
        //         url: `${apiRoot}${data.url}`,
        //         method: "POST",
        //         headers: data.headers,
        //         body: data.body,
        //     }),
        //     invalidatesTags: ["getUserDataModule"],
        // }),

        updateUserFromAdmin: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
                body: data.body,
            }),
            invalidatesTags: [
                "getAllUsersAdminPanel",
                "getUserDetailsInAdminPanel",
            ],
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
    useGetAllUsersQuery,
    useGetAllSportsQuery,
    useGetAcademiesQuery,
    useGetUserDetailsQuery,
    useGetCoachByCoachIdQuery,
    useGetCoachBySportIdQuery,
    useGetPlayerSessionsQuery,
    useGetBatchesForAdminQuery,
    useGetBatchesByCoachIdQuery,
    useGetDashboardDetailsQuery,
    useGetPlayersOfBatchesQuery,
    useGetSubscribedPlayersQuery,
    useGetSingleUserDetailsQuery,
    useGetAdminTransactionsQuery,
    useGetTransferableBatchesQuery,

    useUserLogOutMutation,
    useCreateBatchMutation,
    useBlacklistUserMutation,
    useGetUserCsvDataMutation,
    useRegisterPlayerMutation,
    useUpdateCoachKycMutation,
    useTransferPlayerMutation,
    useDeactivateBatchMutation,
    useUpdateProfilePicMutation,
    useSearchUserOrSportMutation,
    // useSendOrderResponseMutation,
    useUserSignUpAndLoginMutation,
    useUpdateCoachProfileMutation,
    useUpdatePlayerProfileMutation,
    useUpdateUserFromAdminMutation,
    useUpdateBatchFromAdminMutation,
    useCheckIsUserRegisteredMutation,
    useCreateOrderForRazorpayMutation,
} = api;
