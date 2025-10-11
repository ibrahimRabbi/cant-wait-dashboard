import { baseApi } from "../../api/baseApi"

 

export const reportApi = baseApi.injectEndpoints({
    endpoints : (builder)=>{
         return {
            getReport : builder.query({
                query: ()=>{
                    return {
                        url: '/ImageReport/get-report',
                        method: 'GET',
                    }
                }
            }),
            getSingleReport : builder.query({
                query: (id)=>{
                    return {
                        url: `/ImageReport/get-single-report/${id}`,
                        method: 'GET',
                    }
                }
            }),
            bannedUser : builder.mutation({
                query: (payload)=>{
                    return {
                        url: `/ImageReport/change-status/${payload?.id}`,
                        method: 'PATCH',
                        body : payload?.data
                    }
                }
            }),
         }
    }
})

export const {useGetReportQuery, useGetSingleReportQuery, useBannedUserMutation} = reportApi