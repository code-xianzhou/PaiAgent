import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { LogoutOutlined } from '@ant-design/icons';

const OutputNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={`workflow-node output-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <div className="node-content">
        <LogoutOutlined style={{ marginRight: 6 }} />
        <span>{(data as Record<string, unknown>).label as string}</span>
      </div>
    </div>
  );
});

OutputNode.displayName = 'OutputNode';
export default OutputNode;
