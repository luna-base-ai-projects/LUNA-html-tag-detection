
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { 
  setCurrentProject, 
  updateProject, 
  addProject, 
  removeProject, 
  setProjects, 
  setLoading, 
  setError, 
  setAutoSaveEnabled, 
  setLastSavedAt, 
  setDirty, 
  addToHistory, 
  undo, 
  redo, 
  addPage, 
  updatePage, 
  removePage, 
  addAsset, 
  removeAsset, 
  resetProject 
} from '../store/slices/projectSlice'
import type { ProjectState, ProjectData, PageData, AssetData } from '../store/slices/projectSlice'

export const useProject = () => {
  const dispatch = useAppDispatch()
  const project = useAppSelector((state) => state.project)

  const actions = {
    setCurrentProject: (projectData: ProjectData) => dispatch(setCurrentProject(projectData)),
    updateProject: (updates: Partial<ProjectData>) => dispatch(updateProject(updates)),
    addProject: (projectData: ProjectData) => dispatch(addProject(projectData)),
    removeProject: (id: string) => dispatch(removeProject(id)),
    setProjects: (projects: ProjectData[]) => dispatch(setProjects(projects)),
    setLoading: (isLoading: boolean) => dispatch(setLoading(isLoading)),
    setError: (error: string | null) => dispatch(setError(error)),
    setAutoSaveEnabled: (enabled: boolean) => dispatch(setAutoSaveEnabled(enabled)),
    setLastSavedAt: (timestamp: string) => dispatch(setLastSavedAt(timestamp)),
    setDirty: (isDirty: boolean) => dispatch(setDirty(isDirty)),
    addToHistory: (projectData: ProjectData) => dispatch(addToHistory(projectData)),
    undo: () => dispatch(undo()),
    redo: () => dispatch(redo()),
    addPage: (page: PageData) => dispatch(addPage(page)),
    updatePage: (pageId: string, updates: Partial<PageData>) => 
      dispatch(updatePage({ pageId, updates })),
    removePage: (pageId: string) => dispatch(removePage(pageId)),
    addAsset: (asset: AssetData) => dispatch(addAsset(asset)),
    removeAsset: (assetId: string) => dispatch(removeAsset(assetId)),
    resetProject: () => dispatch(resetProject()),
  }

  const selectors = {
    getCurrentProject: () => project.currentProject,
    getProjects: () => project.projects,
    getProjectById: (id: string) => project.projects.find(p => p.id === id),
    getPages: () => project.currentProject?.pages || [],
    getPageById: (pageId: string) => project.currentProject?.pages.find(p => p.id === pageId),
    getHomePage: () => project.currentProject?.pages.find(p => p.isHome),
    getAssets: () => project.currentProject?.assets || [],
    getAssetById: (assetId: string) => project.currentProject?.assets.find(a => a.id === assetId),
    getAssetsByType: (type: 'image' | 'video' | 'audio' | 'font' | 'other') => 
      project.currentProject?.assets.filter(a => a.type === type) || [],
    canUndo: () => project.historyIndex > 0,
    canRedo: () => project.historyIndex < project.history.length - 1,
    getHistorySize: () => project.history.length,
    getCurrentHistoryIndex: () => project.historyIndex,
  }

  return {
    project: project as ProjectState,
    actions,
    selectors,
  }
}
