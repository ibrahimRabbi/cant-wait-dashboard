import { baseApi } from "../../api/baseApi";

const subscriptionApi = baseApi.injectEndpoints({
    endpoints: (builder) => {
        return {
            getAllSubcription: builder.query({
                query: () => {
                    return {
                        url: '/subscription/all-subcription',
                        method: 'GET',
                    }
                }
            }),
            createSubscription : builder.mutation({
                query:(data)=>{
                    return{
                        url:'/subscription/create-subcription',
                        method:'POST',
                        body:data
                    }
                }
            }),
            deleteSubscription: builder.mutation({
                query: (id) => {
                    return {
                        url: `/subscription/delete-subcription/${id}`,
                        method: 'DELETE',
                    }
                },
                invalidatesTags: ['Subscriptions']
            }),
        }

    }
})

export const { useGetAllSubcriptionQuery, useCreateSubscriptionMutation, useDeleteSubscriptionMutation } = subscriptionApi;
