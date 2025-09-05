
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Project {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
  pages: Page[]
  settings: ProjectSettings
}

interface Page {
  id: string
  name: string
  components: string[]
  styles: Record<string, any>
}

interface ProjectSettings {
  title: string
  description: string
  meta: Record<string, string>
  customCSS: string
  customJS: string
}

interface ProjectState {
  projects: Project[]
  currentProject: Project | null
  currentPage: Page | null
  history: Project[]
  historyIndex: number
  maxHistorySize: number
  isDirty: boolean
  autoSave: boolean
}

const initialState: ProjectState = {
  projects: [],
  currentProject: null,
  currentPage: null,
  history: [],
  historyIndex: -1,
  maxHistorySize: 50,
  isDirty: false,
  autoSave: true,
}

const projectSlice = createSlice({
  name: 'project',
  initialState,
  reducers: {
    createProject: (state, action: PayloadAction<Omit<Project, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const newProject: Project = {
        ...action.payload,
        id: `project_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      state.projects.push(newProject)
      state.currentProject = newProject
      state.isDirty = false
    },
    updateProject: (state, action: PayloadAction<{ id: string; updates: Partial<Project> }>) => {
      const { id, updates } = action.payload
      const projectIndex = state.projects.findIndex(p => p.id === id)
      if (projectIndex !== -1) {
        state.projects[projectIndex] = { ...state.projects[projectIndex], ...updates, updatedAt: new Date().toISOString() }
        if (state.currentProject?.id === id) {
          state.currentProject = state.projects[projectIndex]
        }
        state.isDirty = true
      }
    },
    deleteProject: (state, action: PayloadAction<string>) => {
      const projectId = action.payload
      state.projects = state.projects.filter(p => p.id !== projectId)
      if (state.currentProject?.id === projectId) {
        state.currentProject = null
      }
    },
    setCurrentProject: (state, action: PayloadAction<Project | null>) => {
      state.currentProject = action.payload
      state.isDirty = false
    },
    addPage: (state, action: PayloadAction<Omit<Page, 'id'>>) => {
      if (!state.currentProject) return
      
      const newPage: Page = {
        ...action.payload,
        id: `page_${Date.now()}`,
      }
      state.currentProject.pages.push(newPage)
      state.currentPage = newPage
      state.isDirty = true
    },
    updatePage: (state, action: PayloadAction<{ projectId: string; pageId: string; updates: Partial<Page> }>) => {
      const { projectId, pageId, updates } = action.payload
      const project = state.projects.find(p => p.id === projectId)
      if (project) {
        const pageIndex = project.pages.findIndex(p => p.id === pageId)
        if (pageIndex !== -1) {
          project.pages[pageIndex] = { ...project.pages[pageIndex], ...updates }
          if (state.currentProject?.id === projectId && state.currentPage?.id === pageId) {
            state.currentPage = project.pages[pageIndex]
          }
          state.isDirty = true
        }
      }
    },
    deletePage: (state, action: PayloadAction<{ projectId: string; pageId: string }>) => {
      const { projectId, pageId } = action.payload
      const project = state.projects.find(p => p.id === projectId)
      if (project) {
        project.pages = project.pages.filter(p => p.id !== pageId)
        if (state.currentProject?.id === projectId && state.currentPage?.id === pageId) {
          state.currentPage = project.pages[0] || null
        }
        state.isDirty = true
      }
    },
    setCurrentPage: (state, action: PayloadAction<Page | null>) => {
      state.currentPage = action.payload
    },
    addToHistory: (state, action: PayloadAction<Project>) => {
      if (state.historyIndex < state.history.length - 1) {
        state.history = state.history.slice(0, state.historyIndex + 1)
      }
      state.history.push(action.payload)
      if (state.history.length > state.maxHistorySize) {
        state.history.shift()
      } else {
        state.historyIndex = state.history.length - 1
      }
    },
    undo: (state) => {
      if (state.historyIndex > 0) {
        state.historyIndex--
        state.currentProject = state.history[state.historyIndex]
        state.isDirty = true
      }
    },
    redo: (state) => {
      if (state.historyIndex < state.history.length - 1) {
        state.historyIndex++
        state.currentProject = state.history[state.historyIndex]
        state.isDirty = true
      }
    },
    canUndo: (state) => state.historyIndex > 0,
    canRedo: (state) => state.historyIndex < state.history.length - 1,
    setDirty: (state, action: PayloadAction<boolean>) => {
      state.isDirty = action.payload
    },
    setAutoSave: (state, action: PayloadAction<boolean>) => {
      state.autoSave = action.payload
    },
    clearHistory: (state) => {
      state.history = []
      state.historyIndex = -1
    },
  },
})

export const {
  createProject,
  updateProject,
  deleteProject,
  setCurrentProject,
  addPage,
  updatePage,
  deletePage,
  setCurrentPage,
  addToHistory,
  undo,
  redo,
  setDirty,
  setAutoSave,
  clearHistory,
} = projectSlice.actions

export default projectSlice.reducer
