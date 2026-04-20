import { NodeTemplate } from '../types';

export const llmNodes: NodeTemplate[] = [
  {
    type: 'deepseek',
    label: 'DeepSeek',
    category: 'llm',
    icon: '🧠',
    description: 'DeepSeek 大模型',
    defaultConfig: { model: 'deepseek-chat', temperature: 0.7, maxTokens: 2048 },
  },
  {
    type: 'qwen',
    label: '通义千问',
    category: 'llm',
    icon: '🌟',
    description: '阿里通义千问大模型',
    defaultConfig: { model: 'qwen-turbo', temperature: 0.7, maxTokens: 2048 },
  },
  {
    type: 'aiping',
    label: 'AI Ping',
    category: 'llm',
    icon: '🏓',
    description: 'AI Ping 大模型',
    defaultConfig: { model: 'ai-ping-v1', temperature: 0.7, maxTokens: 2048 },
  },
  {
    type: 'zhipu',
    label: '智谱',
    category: 'llm',
    icon: '🔮',
    description: '智谱清言大模型',
    defaultConfig: { model: 'glm-4', temperature: 0.7, maxTokens: 2048 },
  },
];

export const toolNodes: NodeTemplate[] = [
  {
    type: 'tts',
    label: '超拟人音频合成',
    category: 'tool',
    icon: '🎙️',
    description: '将文本转换为超拟人语音',
    defaultConfig: { voice: 'default', speed: 1.0, format: 'mp3' },
  },
];

export const allNodeTemplates = [...llmNodes, ...toolNodes];
