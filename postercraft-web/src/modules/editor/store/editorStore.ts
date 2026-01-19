import { create } from 'zustand';
import type { CanvasData, Element, CanvasPreset } from '@/shared/types';

interface EditorState {
  // 画布状态
  canvasSize: { width: number; height: number };
  canvasPreset: CanvasPreset | null;
  background: string;
  zoom: number;

  // 辅助功能
  showGrid: boolean; // 显示网格
  showRuler: boolean; // 显示标尺
  gridSize: number; // 网格大小

  // 元素状态
  elements: Element[];
  selectedIds: string[];
  clipboard: Element[]; // 剪贴板

  // 历史记录
  history: CanvasData[];
  historyIndex: number;
  maxHistoryLength: number;

  // Actions - 画布
  setCanvasSize: (size: { width: number; height: number }) => void;
  setCanvasPreset: (preset: CanvasPreset | null) => void;
  setBackground: (bg: string) => void;
  setZoom: (zoom: number) => void;

  // Actions - 辅助功能
  toggleGrid: () => void;
  toggleRuler: () => void;
  setGridSize: (size: number) => void;

  // Actions - 元素
  addElement: (element: Element) => void;
  updateElement: (id: string, updates: Partial<Element>) => void;
  deleteElement: (id: string) => void;
  deleteSelectedElements: () => void;
  duplicateElement: (id: string) => void;
  copyElements: () => void;
  pasteElements: () => void;
  selectAll: () => void;

  // Actions - 选择
  setSelectedIds: (ids: string[]) => void;
  selectElement: (id: string, append?: boolean) => void;
  clearSelection: () => void;

  // Actions - 图层
  moveElement: (id: string, direction: 'up' | 'down' | 'top' | 'bottom') => void;

  // Actions - 历史记录
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // Actions - 数据
  loadCanvasData: (data: CanvasData) => void;
  getCanvasData: () => CanvasData;
  resetCanvas: () => void;
}

const INITIAL_STATE = {
  canvasSize: { width: 375, height: 667 },
  canvasPreset: 'phone-poster' as CanvasPreset,
  background: '#FFFFFF',
  zoom: 1,
  showGrid: false,
  showRuler: true,
  gridSize: 10,
  elements: [],
  selectedIds: [],
  clipboard: [],
  history: [],
  historyIndex: -1,
  maxHistoryLength: 50,
};

export const useEditorStore = create<EditorState>((set, get) => ({
  ...INITIAL_STATE,

  // 画布操作
  setCanvasSize: (size) => {
    set({ canvasSize: size });
    get().saveToHistory();
  },

  setCanvasPreset: (preset) => set({ canvasPreset: preset }),

  setBackground: (bg) => {
    set({ background: bg });
    get().saveToHistory();
  },

  setZoom: (zoom) => set({ zoom: Math.max(0.1, Math.min(4, zoom)) }),

  // 辅助功能操作
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  toggleRuler: () => set((state) => ({ showRuler: !state.showRuler })),
  setGridSize: (size) => set({ gridSize: Math.max(5, Math.min(50, size)) }),

  // 元素操作
  addElement: (element) => {
    set((state) => ({
      elements: [...state.elements, element],
      selectedIds: [element.id],
    }));
    get().saveToHistory();
  },

  updateElement: (id, updates) => {
    set((state) => ({
      elements: state.elements.map((el) =>
        el.id === id ? ({ ...el, ...updates } as Element) : el
      ),
    }));
  },

  deleteElement: (id) => {
    set((state) => ({
      elements: state.elements.filter((el) => el.id !== id),
      selectedIds: state.selectedIds.filter((sid) => sid !== id),
    }));
    get().saveToHistory();
  },

  deleteSelectedElements: () => {
    set((state) => ({
      elements: state.elements.filter((el) => !state.selectedIds.includes(el.id)),
      selectedIds: [],
    }));
    get().saveToHistory();
  },

  duplicateElement: (id) => {
    const state = get();
    const element = state.elements.find((el) => el.id === id);
    if (!element) return;

    const newElement: Element = {
      ...element,
      id: `${element.type}_${Date.now()}`,
      name: `${element.name} (副本)`,
      position: {
        x: element.position.x + 20,
        y: element.position.y + 20,
      },
    };

    set((state) => ({
      elements: [...state.elements, newElement],
      selectedIds: [newElement.id],
    }));
    get().saveToHistory();
  },

  // 复制元素
  copyElements: () => {
    const state = get();
    const selectedElements = state.elements.filter((el) =>
      state.selectedIds.includes(el.id)
    );
    set({ clipboard: selectedElements });
  },

  // 粘贴元素
  pasteElements: () => {
    const state = get();
    if (state.clipboard.length === 0) return;

    const timestamp = Date.now();
    const newElements = state.clipboard.map((el, index) => ({
      ...el,
      id: `${el.type}_${timestamp}_${index}`,
      name: `${el.name} (副本)`,
      position: {
        x: el.position.x + 20,
        y: el.position.y + 20,
      },
    }));

    const newIds = newElements.map((el) => el.id);

    set((state) => ({
      elements: [...state.elements, ...newElements],
      selectedIds: newIds,
    }));
    get().saveToHistory();
  },

  // 全选
  selectAll: () => {
    const state = get();
    const allIds = state.elements.map((el) => el.id);
    set({ selectedIds: allIds });
  },

  // 选择操作
  setSelectedIds: (ids) => set({ selectedIds: ids }),

  selectElement: (id, append = false) => {
    set((state) => ({
      selectedIds: append
        ? state.selectedIds.includes(id)
          ? state.selectedIds.filter((sid) => sid !== id)
          : [...state.selectedIds, id]
        : [id],
    }));
  },

  clearSelection: () => set({ selectedIds: [] }),

  // 图层操作
  moveElement: (id, direction) => {
    set((state) => {
      const elements = [...state.elements];
      const index = elements.findIndex((el) => el.id === id);
      if (index === -1) return state;

      let newIndex = index;
      switch (direction) {
        case 'up':
          newIndex = Math.min(elements.length - 1, index + 1);
          break;
        case 'down':
          newIndex = Math.max(0, index - 1);
          break;
        case 'top':
          newIndex = elements.length - 1;
          break;
        case 'bottom':
          newIndex = 0;
          break;
      }

      if (newIndex !== index) {
        const [element] = elements.splice(index, 1);
        elements.splice(newIndex, 0, element);
      }

      return { elements };
    });
    get().saveToHistory();
  },

  // 历史记录
  saveToHistory: () => {
    const state = get();
    const canvasData = state.getCanvasData();
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(canvasData);

    // 限制历史记录长度
    if (newHistory.length > state.maxHistoryLength) {
      newHistory.shift();
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    });
  },

  undo: () => {
    const state = get();
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      const canvasData = state.history[newIndex];
      set({
        historyIndex: newIndex,
        canvasSize: canvasData.canvas,
        background: canvasData.canvas.background,
        elements: canvasData.elements,
        selectedIds: [],
      });
    }
  },

  redo: () => {
    const state = get();
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      const canvasData = state.history[newIndex];
      set({
        historyIndex: newIndex,
        canvasSize: canvasData.canvas,
        background: canvasData.canvas.background,
        elements: canvasData.elements,
        selectedIds: [],
      });
    }
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  // 数据操作
  loadCanvasData: (data) => {
    set({
      canvasSize: { width: data.canvas.width, height: data.canvas.height },
      canvasPreset: data.canvas.preset || null,
      background: data.canvas.background,
      elements: data.elements,
      selectedIds: [],
      history: [data],
      historyIndex: 0,
    });
  },

  getCanvasData: () => {
    const state = get();
    return {
      version: '1.0',
      canvas: {
        ...state.canvasSize,
        background: state.background,
        preset: state.canvasPreset || undefined,
      },
      elements: state.elements,
    };
  },

  resetCanvas: () => {
    set({
      ...INITIAL_STATE,
      history: [],
      historyIndex: -1,
    });
  },
}));
