import { baseApi } from "../../api/baseApi"

export const bookEventApi = baseApi.injectEndpoints({
    endpoints : (builder)=>{
         return {
            getAllBookEvent : builder.query({
                query: ()=>{
                    return {
                        url: '/book/get-book-event',
                        method: 'GET',
                    }
                }
            }),
            getAllEvent : builder.query({
                query: ()=>{
                    return {
                        url: '/event/get-event',
                        method: 'GET',
                    }
                }
            }),
            getSingleEvent : builder.query({
                query: (id)=>{
                    return {
                        url: `/event/get-single-event/${id}`,
                        method: 'GET',
                    }
                }
            }),
            createEvent : builder.mutation({
                query: (data)=>{
                    return {
                        url: '/event/create-event',
                        method: 'POST',
                        body: data
                    }
                }
            }),
            deleteEvent : builder.mutation({
                query: (id)=>{
                    return {
                        url: `/event/delete-event/${id}`,
                        method: 'PATCH',
                    }
                }
            }),
            updateEvent : builder.mutation({
                query: ({id, data})=>{
                    return {
                        url: `/event/update-event/${id}`,
                        method: 'PATCH',
                        body: data
                    }
                }
            })
         }
    }
})
 
 export const {useGetAllBookEventQuery, useGetAllEventQuery, useDeleteEventMutation, useCreateEventMutation, useUpdateEventMutation, useGetSingleEventQuery} = bookEventApi