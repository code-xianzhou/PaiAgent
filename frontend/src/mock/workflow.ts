import type { Node, Edge } from '@xyflow/react';

export const defaultNodes: Node[] = [
  {
    id: 'input-1',
    type: 'inputNode',
    position: { x: 350, y: 40 },
    data: { label: '输入', category: 'input', config: {} },
  },
  {
    id: 'llm-1',
    type: 'llmNode',
    position: { x: 330, y: 200 },
    data: {
      label: '通义千问',
      category: 'llm',
      nodeType: 'qwen',
      config: { model: 'qwen-turbo', temperature: 0.7, maxTokens: 2048, systemPrompt: '' },
    },
  },
  {
    id: 'tool-1',
    type: 'toolNode',
    position: { x: 300, y: 380 },
    data: {
      label: '超拟人音频合成',
      category: 'tool',
      nodeType: 'tts',
      config: { voice: 'default', speed: 1.0, format: 'mp3' },
    },
  },
  {
    id: 'output-1',
    type: 'outputNode',
    position: { x: 340, y: 560 },
    data: {
      label: '输出',
      category: 'output',
      config: {
        outputs: [{ name: 'output', refType: 'reference', refValue: '超拟人音频合成.audioUrl' }],
        responseTemplate: '{{output}}',
      },
    },
  },
];

export const defaultEdges: Edge[] = [
  { id: 'e-input-llm', source: 'input-1', target: 'llm-1', type: 'smoothstep', animated: true },
  { id: 'e-llm-tool', source: 'llm-1', target: 'tool-1', type: 'smoothstep', animated: true },
  { id: 'e-tool-output', source: 'tool-1', target: 'output-1', type: 'smoothstep', animated: true },
];
