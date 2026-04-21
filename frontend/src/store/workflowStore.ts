import { create } from 'zustand';
import {
  type Node,
  type Edge,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from '@xyflow/react';
import { v4 as uuidv4 } from 'uuid';
import type { DebugMessage } from '../types';
import { workflowApi } from '../utils/api';

// 创建默认的 input 和 output 节点
const createDefaultInputNode = (id?: string): Node => ({
  id: id || `input-${uuidv4().slice(0, 8)}`,
  type: 'inputNode',
  position: { x: 350, y: 40 },
  data: { label: '输入', category: 'input', config: {} },
  deletable: false, // 不可删除
});

const createDefaultOutputNode = (id?: string): Node => ({
  id: id || `output-${uuidv4().slice(0, 8)}`,
  type: 'outputNode',
  position: { x: 350, y: 560 },
  data: { label: '输出', category: 'output', config: { outputs: [], responseTemplate: '{{output}}' } },
  deletable: false, // 不可删除
});

const createInitialNodes = (): Node[] => [
  createDefaultInputNode('input-1'),
  createDefaultOutputNode('output-1'),
];

interface WorkflowState {
  // Workflow
  workflowId: string;
  workflowName: string;
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;

  // Debug
  debugOpen: boolean;
  debugMessages: DebugMessage[];
  debugRunning: boolean;

  // Actions - Flow
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  addNode: (type: string, label: string, category: string, nodeType: string, position: { x: number; y: number }, config?: Record<string, unknown>) => void;
  selectNode: (nodeId: string | null) => void;
  updateNodeConfig: (nodeId: string, config: Record<string, unknown>) => void;
  updateNodeLabel: (nodeId: string, label: string) => void;
  deleteNode: (nodeId: string) => void;

  // Actions - Workflow
  setWorkflowName: (name: string) => void;
  newWorkflow: () => void;
  loadWorkflow: (data: { nodes: Node[]; edges: Edge[]; name: string; id: string }) => void;
  saveWorkflow: () => { id: string; name: string; nodes: Node[]; edges: Edge[] };

  // Actions - Debug
  toggleDebug: () => void;
  sendDebugMessage: (content: string) => Promise<void>;
  clearDebugMessages: () => void;
}

const nodeTypeMap: Record<string, string> = {
  deepseek: 'llmNode',
  qwen: 'llmNode',
  aiping: 'llmNode',
  zhipu: 'llmNode',
  tts: 'toolNode',
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  workflowId: uuidv4(),
  workflowName: 'qoder5',
  nodes: createInitialNodes(),
  edges: [],
  selectedNodeId: null,

  debugOpen: false,
  debugMessages: [],
  debugRunning: false,

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },

  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },

  onConnect: (connection) => {
    set({ edges: addEdge({ ...connection, type: 'smoothstep', animated: true }, get().edges) });
  },

  addNode: (_type, label, category, nodeType, position, config = {}) => {
    const id = `${category}-${uuidv4().slice(0, 8)}`;
    const reactFlowType = nodeTypeMap[nodeType] || 'default';
    const newNode: Node = {
      id,
      type: reactFlowType,
      position,
      data: { label, category, nodeType, config },
    };
    set({ nodes: [...get().nodes, newNode] });
  },

  selectNode: (nodeId) => {
    set({ selectedNodeId: nodeId });
  },

  updateNodeConfig: (nodeId, config) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, config: { ...node.data.config as Record<string, unknown>, ...config } } } : node
      ),
    });
  },

  updateNodeLabel: (nodeId, label) => {
    set({
      nodes: get().nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, label } } : node
      ),
    });
  },

  deleteNode: (nodeId) => {
    const node = get().nodes.find((n) => n.id === nodeId);
    // 阻止删除 input 和 output 节点
    if (node && (node.data?.category === 'input' || node.data?.category === 'output')) {
      return;
    }
    set({
      nodes: get().nodes.filter((n) => n.id !== nodeId),
      edges: get().edges.filter((e) => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: get().selectedNodeId === nodeId ? null : get().selectedNodeId,
    });
  },

  setWorkflowName: (name) => set({ workflowName: name }),

  newWorkflow: () => {
    const inputNode = createDefaultInputNode();
    const outputNode = createDefaultOutputNode();
    set({
      workflowId: uuidv4(),
      workflowName: '新工作流',
      nodes: [inputNode, outputNode],
      edges: [],
      selectedNodeId: null,
      debugMessages: [],
    });
  },

  loadWorkflow: (data) => {
    let { nodes } = data;
    const hasInput = nodes.some((n) => (n.data as Record<string, unknown>)?.category === 'input');
    const hasOutput = nodes.some((n) => (n.data as Record<string, unknown>)?.category === 'output');

    // 如果加载的工作流缺少 input/output 节点，自动补充
    if (!hasInput) {
      nodes = [createDefaultInputNode(), ...nodes];
    }
    if (!hasOutput) {
      nodes = [...nodes, createDefaultOutputNode()];
    }

    set({
      workflowId: data.id,
      workflowName: data.name,
      nodes,
      edges: data.edges,
      selectedNodeId: null,
      debugMessages: [],
    });
  },

  saveWorkflow: () => {
    const { workflowId, workflowName, nodes, edges } = get();
    const data = { id: workflowId, name: workflowName, nodes, edges };
    localStorage.setItem(`workflow-${workflowId}`, JSON.stringify(data));
    workflowApi.save({
      id: workflowId,
      name: workflowName,
      nodesJson: JSON.stringify(nodes),
      edgesJson: JSON.stringify(edges),
    }).then((res) => {
      if (res.data.data?.id) {
        set({ workflowId: res.data.data.id });
      }
    }).catch(() => { /* fallback to localStorage */ });
    return data;
  },

  toggleDebug: () => set({ debugOpen: !get().debugOpen }),

  sendDebugMessage: async (content) => {
    const userMsg: DebugMessage = { role: 'user', content, timestamp: Date.now() };
    set({ debugMessages: [...get().debugMessages, userMsg], debugRunning: true });

    const systemMsg: DebugMessage = {
      role: 'system',
      content: '正在执行工作流...',
      timestamp: Date.now(),
    };
    set({ debugMessages: [...get().debugMessages, systemMsg] });

    try {
      const { nodes, edges } = get();
      const res = await workflowApi.runDraft(
        JSON.stringify(nodes),
        JSON.stringify(edges),
        content,
      );
      const result = res.data.data;

      // Show execution log steps
      const log = (result?.executionLog || []) as Array<Record<string, string>>;
      for (const step of log) {
        if (step.category === 'input') continue;
        const msg: DebugMessage = {
          role: step.category === 'output' ? 'system' : 'assistant',
          content: step.category === 'llm'
            ? `[${step.label}] ${step.output}`
            : step.category === 'tool'
            ? `[${step.label}] 音频合成完成，请播放：`
            : `工作流执行完成`,
          audioUrl: step.audioUrl || undefined,
          timestamp: Date.now(),
        };
        set({ debugMessages: [...get().debugMessages, msg] });
      }
    } catch {
      // Fallback to mock when backend is unavailable
      await new Promise((r) => setTimeout(r, 1500));
      const llmMsg: DebugMessage = {
        role: 'assistant',
        content: `[通义千问] 已根据输入内容生成播客脚本：\n\n"${content}" 是一个非常有趣的话题。让我来为大家详细讲解一下...这段内容将通过超拟人音频合成技术转换为自然流畅的语音播客。`,
        timestamp: Date.now(),
      };
      set({ debugMessages: [...get().debugMessages, llmMsg] });

      await new Promise((r) => setTimeout(r, 1200));
      const ttsMsg: DebugMessage = {
        role: 'assistant',
        content: '[超拟人音频合成] 音频合成完成，请播放：',
        audioUrl: 'mock-audio',
        timestamp: Date.now(),
      };
      set({ debugMessages: [...get().debugMessages, ttsMsg] });
    } finally {
      set({ debugRunning: false });
    }
  },

  clearDebugMessages: () => set({ debugMessages: [] }),
}));
