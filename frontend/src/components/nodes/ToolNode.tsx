import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { ToolOutlined } from '@ant-design/icons';

const iconMap: Record<string, string> = {
  tts: '🎙️',
};

const ToolNode = memo(({ data, selected }: NodeProps) => {
  const d = data as Record<string, unknown>;
  const nodeType = (d.nodeType as string) || 'tts';
  const icon = iconMap[nodeType];

  return (
    <div className={`workflow-node tool-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-content">
        {icon ? <span style={{ marginRight: 6 }}>{icon}</span> : <ToolOutlined style={{ marginRight: 6 }} />}
        <span>{d.label as string}</span>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

ToolNode.displayName = 'ToolNode';
export default ToolNode;
