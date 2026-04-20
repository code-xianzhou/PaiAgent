import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { RobotOutlined } from '@ant-design/icons';

const iconMap: Record<string, string> = {
  deepseek: '🧠',
  qwen: '🌟',
  aiping: '🏓',
  zhipu: '🔮',
};

const LlmNode = memo(({ data, selected }: NodeProps) => {
  const d = data as Record<string, unknown>;
  const nodeType = (d.nodeType as string) || 'qwen';
  const icon = iconMap[nodeType];

  return (
    <div className={`workflow-node llm-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-content">
        {icon ? <span style={{ marginRight: 6 }}>{icon}</span> : <RobotOutlined style={{ marginRight: 6 }} />}
        <span>{d.label as string}</span>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

LlmNode.displayName = 'LlmNode';
export default LlmNode;
