
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/' }),
  endpoints: (builder) => ({
    getProjects: builder.query({
      query: () => 'projects',
    }),
    getComponents: builder.query({
      query: () => 'components',
    }),
    saveProject: builder.mutation({
      query: (project) => ({
        url: 'projects',
        method: 'POST',
        body: project,
      }),
    }),
  }),
})

export const { useGetProjectsQuery, useGetComponentsQuery, useSaveProjectMutation } = api
