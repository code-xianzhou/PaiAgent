import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { LoginOutlined } from '@ant-design/icons';

const InputNode = memo(({ data, selected }: NodeProps) => {
  return (
    <div className={`workflow-node input-node ${selected ? 'selected' : ''}`}>
      <Handle type="source" position={Position.Bottom} />
      <div className="node-content">
        <LoginOutlined style={{ marginRight: 6 }} />
        <span>{(data as Record<string, unknown>).label as string}</span>
      </div>
    </div>
  );
});

InputNode.displayName = 'InputNode';
export default InputNode;
