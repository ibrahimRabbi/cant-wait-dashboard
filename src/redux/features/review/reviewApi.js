import { baseApi } from "../../api/baseApi";

export const reviewApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getReviews: builder.query({
            query: () => {
                return {
                    url: `/review/get-all-review`,
                    method: 'GET',
                }
            },
            providesTags: ['Review']
        }),
        deleteReview: builder.mutation({
            query: (id) => ({
                url: `/review/delete-reviews/${id}`,
                method: 'PATCH',
            }),
            invalidatesTags: ['Review']
        }),
        singleReview: builder.query({
            query: (id) => ({
                url: `/review/single-reviews/${id}`,
                method: 'GET',
            }),
            providesTags: ['Review']
        }),
        updateReview: builder.mutation({
            query: ({ id, data }) => {
                return {
                    url: `/review/update-reviews/${id}`,
                    method: 'PATCH',
                    body: data,
                }
            },
            invalidatesTags: ['Review']
        }),
    }),
});
export const { useGetReviewsQuery, useDeleteReviewMutation, useSingleReviewQuery, useUpdateReviewMutation } = reviewApi;