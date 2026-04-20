import { type DragEvent } from 'react';
import { Collapse } from 'antd';
import { RobotOutlined, ToolOutlined } from '@ant-design/icons';
import { llmNodes, toolNodes } from '../../mock/nodeTemplates';
import type { NodeTemplate } from '../../types';

function NodeItem({ template }: { template: NodeTemplate }) {
  const onDragStart = (e: DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('application/paiagent-node', JSON.stringify(template));
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="node-item" draggable onDragStart={onDragStart}>
      <span className="node-item-icon">{template.icon}</span>
      <span className="node-item-label">{template.label}</span>
    </div>
  );
}

export default function NodeLibrary() {
  const items = [
    {
      key: 'llm',
      label: (
        <span>
          <RobotOutlined style={{ marginRight: 6 }} />
          大模型节点
        </span>
      ),
      children: (
        <div className="node-list">
          {llmNodes.map((t) => (
            <NodeItem key={t.type} template={t} />
          ))}
        </div>
      ),
    },
    {
      key: 'tool',
      label: (
        <span>
          <ToolOutlined style={{ marginRight: 6 }} />
          工具节点
        </span>
      ),
      children: (
        <div className="node-list">
          {toolNodes.map((t) => (
            <NodeItem key={t.type} template={t} />
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="node-library">
      <div className="node-library-title">节点库</div>
      <Collapse
        defaultActiveKey={['llm', 'tool']}
        ghost
        items={items}
      />
      <div className="node-library-hint">💡 拖拽节点到画布中使用</div>
    </div>
  );
}
