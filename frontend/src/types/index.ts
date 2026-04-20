export type NodeCategory = 'llm' | 'tool' | 'input' | 'output';

export interface NodeTemplate {
  type: string;
  label: string;
  category: NodeCategory;
  icon: string;
  description?: string;
  defaultConfig?: Record<string, unknown>;
}

export interface NodeConfig {
  id: string;
  type: string;
  label: string;
  category: NodeCategory;
  config: Record<string, unknown>;
}

export interface WorkflowData {
  id: string;
  name: string;
  nodes: import('@xyflow/react').Node[];
  edges: import('@xyflow/react').Edge[];
  createdAt?: string;
  updatedAt?: string;
}

export interface DebugMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  audioUrl?: string;
  timestamp: number;
}

export interface OutputConfig {
  name: string;
  refType: 'reference' | 'value';
  refValue: string;
}
