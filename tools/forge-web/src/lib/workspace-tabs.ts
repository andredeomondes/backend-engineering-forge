export type WorkspaceTab = { path: string; id: number };
export type TabState = { tabs: WorkspaceTab[]; active: number; nextId: number; previousPath?: string };

const home = { id: 1, path: "/" };
export const initialTabs: TabState = { tabs: [home], active: home.id, nextId: 2 };

export function selectWorkspaceTab(state: TabState, id: number): TabState {
  if (state.active === id) return state;
  return { ...state, active: id, previousPath: state.tabs.find((tab) => tab.id === state.active)?.path };
}

export function openWorkspaceTab(state: TabState, path: string): TabState {
  const existing = state.tabs.find((tab) => tab.path === path);
  if (existing) return selectWorkspaceTab(state, existing.id);
  const tab = { path, id: state.nextId };
  return { ...selectWorkspaceTab(state, tab.id), tabs: [...state.tabs, tab], nextId: tab.id + 1 };
}

export function closeWorkspaceTab(state: TabState, id: number): TabState {
  const index = state.tabs.findIndex((tab) => tab.id === id);
  if (index < 0) return state;
  const tabs = state.tabs.filter((tab) => tab.id !== id);
  if (!tabs.length) return openWorkspaceTab({ ...state, tabs, active: 0 }, "/");
  const target = state.active === id ? tabs[Math.max(0, index - 1)].id : state.active;
  return { ...selectWorkspaceTab(state, target), tabs };
}
