import { baseApi } from "../../api/baseApi";

export const authApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        adminSign: builder.mutation({
            query: (data) => {
                return {
                    url: '/auth/admin-sign-in',
                    method: 'POST',
                    body: data
                }
            }
        }),
        getUser : builder.query({
            query : ()=>{
                return {
                    url : '/user/get-user',
                    method: 'GET'
                }
            }
        })
    }),
});

export const {useAdminSignMutation, useGetUserQuery} = authApi;