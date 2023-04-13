import { createApi } from "@reduxjs/toolkit/query/react";
import { apiRoot, baseQuery } from "../../global";

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQuery,
    endpoints: (builder) => ({
        userLogin: builder.mutation<any, any>({
            query: (data: any) => ({
                url: `${apiRoot}${data.url}`,
                method: "POST",
                body: data.body,
            }),
        }),
    }),
});
