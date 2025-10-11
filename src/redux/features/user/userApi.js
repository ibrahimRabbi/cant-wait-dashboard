import { baseApi } from "../../api/baseApi";

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => {
      return {
          getAllUser: builder.query({
            query: ({limit, page, sort}) => {
                return {
                    url: `/user/get-all-user?limit=${limit}&page=${page}&sort=${sort}`,
                    method: 'GET'
                }
            }
        }),

          getUserState: builder.query({
            query: () => {
                return {
                    url: '/user/get-user-state',
                    method: 'GET'
                }
            }
        }),
          getSingleUser: builder.query({
            query: (id) => {
                return {
                    url: `/user/get-user-by-id/${id}`,
                    method: 'GET'
                }
            }
        }),
          deletedUser: builder.mutation({
            query: (id) => {
                return {
                    url: `/user/delete-user/${id}`,
                    method: 'PATCH'
                }
            }
        }),
          changeStatus: builder.mutation({
            query: (payload) => {
                
                return {
                    url: `/user/change-status/${payload?.id}`,
                    method: 'PATCH',
                    body : payload?.data
                }
            }
        }),
          getStatusBasedUser: builder.query({
            query: ({status, page, limit}) => {
                return {
                    url: `/user/get-status-based-user?status=${status}&page=${page}&limit=${limit}`,
                    method: 'GET',
                }
            }
        }),
          getSubscriberUser: builder.query({
            query: ({page, limit}) => {
                return {
                    url: `/user/get-subscriber-user?page=${page}&limit=${limit}`,
                    method: 'GET',
                }
            }
        }),
      }
    }
})

export const {useGetAllUserQuery, useGetUserStateQuery, useGetSingleUserQuery, useDeletedUserMutation, useChangeStatusMutation, useGetStatusBasedUserQuery, useGetSubscriberUserQuery} = userApi