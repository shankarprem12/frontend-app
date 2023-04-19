import { createApi } from "@reduxjs/toolkit/query/react";
import { apiRoot, baseQuery } from "../../global";

export const api: any = createApi({
    reducerPath: "api",
    baseQuery: baseQuery,
    tagTypes: [],

    endpoints: (builder) => ({
        userSignUpAndLogin: builder.mutation<any, any>({
            query: (data: any) => {
                console.log('data api root', data);

                return {
                    url: `${apiRoot}${data.url}`,
                    method: "POST",
                    body: data.body,
                };
            },
        }),

        userLogOut: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                headers: data.headers,
            }),
        }),
    }),
});

export const { useUserLogOutMutation, useUserSignUpAndLoginMutation } = api;
