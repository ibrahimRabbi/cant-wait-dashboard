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
        }),
         sendOtp: builder.mutation({
                query: (payload) => {
                    return {
                        url: '/otp/send-otp',
                        method: 'POST',
                        body: payload
                    }
                },
                invalidatesTags: ['auth']
            }),

            verifyOtp : builder.mutation({
                query: (payload) => {
                    return {
                        url: `/otp/verify-otp`,
                        method: 'POST',
                        body: payload
                    }
                },
                invalidatesTags: ['auth']
            }),

           resetPassword : builder.mutation({
                query: (payload) => {
                    return {
                        url: `/auth/reset-password?email=${payload?.email}`,
                        method: 'PATCH',
                        body: payload?.data
                    }
                },
                invalidatesTags: ['auth']
            }),
    }),
});

export const {useAdminSignMutation, useGetUserQuery, useSendOtpMutation,useVerifyOtpMutation, useResetPasswordMutation } = authApi;