import { useMemo } from 'react';
import { Input, Select, Slider, Button, Space, Divider, Typography, Empty } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { useWorkflowStore } from '../../store/workflowStore';

const { Text, Title } = Typography;
const { TextArea } = Input;

export default function NodeConfigPanel() {
  const { nodes, selectedNodeId, updateNodeConfig, updateNodeLabel, deleteNode } = useWorkflowStore();

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId),
    [nodes, selectedNodeId],
  );

  if (!selectedNode) {
    return (
      <div className="config-panel">
        <Empty description="点击节点查看配置" style={{ marginTop: 100 }} />
      </div>
    );
  }

  const data = selectedNode.data as Record<string, unknown>;
  const config = (data.config || {}) as Record<string, unknown>;
  const category = data.category as string;

  const renderLlmConfig = () => (
    <>
      <div className="config-section">
        <Text strong>模型选择</Text>
        <Select
          style={{ width: '100%', marginTop: 4 }}
          value={(config.model as string) || 'qwen-turbo'}
          onChange={(v) => updateNodeConfig(selectedNode.id, { model: v })}
          options={[
            { label: 'qwen-turbo', value: 'qwen-turbo' },
            { label: 'qwen-plus', value: 'qwen-plus' },
            { label: 'qwen-max', value: 'qwen-max' },
            { label: 'deepseek-chat', value: 'deepseek-chat' },
            { label: 'glm-4', value: 'glm-4' },
          ]}
        />
      </div>
      <div className="config-section">
        <Text strong>温度 (Temperature)</Text>
        <Slider
          min={0}
          max={2}
          step={0.1}
          value={(config.temperature as number) || 0.7}
          onChange={(v) => updateNodeConfig(selectedNode.id, { temperature: v })}
        />
      </div>
      <div className="config-section">
        <Text strong>最大 Token 数</Text>
        <Slider
          min={256}
          max={8192}
          step={256}
          value={(config.maxTokens as number) || 2048}
          onChange={(v) => updateNodeConfig(selectedNode.id, { maxTokens: v })}
        />
      </div>
      <div className="config-section">
        <Text strong>系统提示词</Text>
        <TextArea
          rows={4}
          placeholder="输入系统提示词..."
          value={(config.systemPrompt as string) || ''}
          onChange={(e) => updateNodeConfig(selectedNode.id, { systemPrompt: e.target.value })}
          style={{ marginTop: 4 }}
        />
      </div>
    </>
  );

  const renderToolConfig = () => (
    <>
      <div className="config-section">
        <Text strong>语音角色</Text>
        <Select
          style={{ width: '100%', marginTop: 4 }}
          value={(config.voice as string) || 'default'}
          onChange={(v) => updateNodeConfig(selectedNode.id, { voice: v })}
          options={[
            { label: '默认音色', value: 'default' },
            { label: '温柔女声', value: 'gentle-female' },
            { label: '磁性男声', value: 'magnetic-male' },
            { label: '活力少年', value: 'energetic-youth' },
            { label: '知性女声', value: 'intellectual-female' },
          ]}
        />
      </div>
      <div className="config-section">
        <Text strong>语速</Text>
        <Slider
          min={0.5}
          max={2.0}
          step={0.1}
          value={(config.speed as number) || 1.0}
          onChange={(v) => updateNodeConfig(selectedNode.id, { speed: v })}
        />
      </div>
      <div className="config-section">
        <Text strong>输出格式</Text>
        <Select
          style={{ width: '100%', marginTop: 4 }}
          value={(config.format as string) || 'mp3'}
          onChange={(v) => updateNodeConfig(selectedNode.id, { format: v })}
          options={[
            { label: 'MP3', value: 'mp3' },
            { label: 'WAV', value: 'wav' },
            { label: 'OGG', value: 'ogg' },
          ]}
        />
      </div>
    </>
  );

  const renderOutputConfig = () => {
    const outputs = (config.outputs || []) as Array<{ name: string; refType: string; refValue: string }>;
    const responseTemplate = (config.responseTemplate as string) || '{{output}}';

    return (
      <>
        <div className="config-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text strong>输出配置</Text>
            <Button
              type="link"
              icon={<PlusOutlined />}
              size="small"
              onClick={() => {
                const newOutputs = [...outputs, { name: 'output', refType: 'reference', refValue: '' }];
                updateNodeConfig(selectedNode.id, { outputs: newOutputs });
              }}
            >
              添加
            </Button>
          </div>
          {outputs.map((out, idx) => (
            <Space key={idx} style={{ width: '100%', marginTop: 8 }} align="center">
              <Input
                size="small"
                style={{ width: 80 }}
                value={out.name}
                onChange={(e) => {
                  const newOutputs = [...outputs];
                  newOutputs[idx] = { ...newOutputs[idx], name: e.target.value };
                  updateNodeConfig(selectedNode.id, { outputs: newOutputs });
                }}
              />
              <Select
                size="small"
                style={{ width: 70 }}
                value={out.refType}
                onChange={(v) => {
                  const newOutputs = [...outputs];
                  newOutputs[idx] = { ...newOutputs[idx], refType: v };
                  updateNodeConfig(selectedNode.id, { outputs: newOutputs });
                }}
                options={[
                  { label: '引用', value: 'reference' },
                  { label: '固定值', value: 'value' },
                ]}
              />
              <Select
                size="small"
                style={{ width: 180 }}
                value={out.refValue}
                onChange={(v) => {
                  const newOutputs = [...outputs];
                  newOutputs[idx] = { ...newOutputs[idx], refValue: v };
                  updateNodeConfig(selectedNode.id, { outputs: newOutputs });
                }}
                options={[
                  { label: '超拟人音频合成.audioUrl', value: '超拟人音频合成.audioUrl' },
                  { label: '超拟人音频合成.text', value: '超拟人音频合成.text' },
                  { label: '通义千问.output', value: '通义千问.output' },
                ]}
              />
            </Space>
          ))}
        </div>
        <div className="config-section">
          <Text strong>回答内容配置</Text>
          <TextArea
            rows={4}
            value={responseTemplate}
            onChange={(e) => updateNodeConfig(selectedNode.id, { responseTemplate: e.target.value })}
            style={{ marginTop: 4 }}
          />
          <Text type="secondary" style={{ fontSize: 12 }}>
            💡 提示: 使用 {'{{ 参数名 }}'} 引用上面定义的参数
          </Text>
        </div>
      </>
    );
  };

  const renderInputConfig = () => (
    <div className="config-section">
      <Text strong>输入变量</Text>
      <Input
        placeholder="用户输入变量名"
        value={(config.variableName as string) || 'userInput'}
        onChange={(e) => updateNodeConfig(selectedNode.id, { variableName: e.target.value })}
        style={{ marginTop: 4 }}
      />
    </div>
  );

  const categoryLabel: Record<string, string> = {
    input: 'input',
    output: 'output',
    llm: 'llm',
    tool: 'tool',
  };

  return (
    <div className="config-panel">
      <Title level={5} style={{ marginBottom: 16 }}>节点配置</Title>

      <div className="config-section">
        <Text type="secondary">节点 ID</Text>
        <div><Text strong>{selectedNode.id}</Text></div>
      </div>

      <div className="config-section">
        <Text type="secondary">节点类型</Text>
        <div><Text strong>{categoryLabel[category] || category}</Text></div>
      </div>

      <Divider style={{ margin: '12px 0' }} />

      <div className="config-section">
        <Text strong>节点名称</Text>
        <Input
          value={data.label as string}
          onChange={(e) => updateNodeLabel(selectedNode.id, e.target.value)}
          style={{ marginTop: 4 }}
        />
      </div>

      {category === 'llm' && renderLlmConfig()}
      {category === 'tool' && renderToolConfig()}
      {category === 'output' && renderOutputConfig()}
      {category === 'input' && renderInputConfig()}

      <Divider style={{ margin: '12px 0' }} />

      {category !== 'input' && category !== 'output' && (
        <Button danger icon={<DeleteOutlined />} onClick={() => deleteNode(selectedNode.id)} block>
          删除节点
        </Button>
      )}

      <Button type="primary" block style={{ marginTop: 12 }}>
        保存配置
      </Button>
    </div>
  );
}
