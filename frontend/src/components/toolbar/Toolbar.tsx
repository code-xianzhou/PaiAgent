import { Input, Button, Space, message, Modal } from 'antd';
import {
  PlusOutlined,
  FolderOpenOutlined,
  SaveOutlined,
  BugOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useWorkflowStore } from '../../store/workflowStore';

export default function Toolbar() {
  const { workflowName, setWorkflowName, newWorkflow, saveWorkflow, toggleDebug } = useWorkflowStore();

  const handleNew = () => {
    Modal.confirm({
      title: '新建工作流',
      content: '新建将清空当前画布，是否继续？',
      onOk: () => {
        newWorkflow();
        message.success('已创建新工作流');
      },
    });
  };

  const handleLoad = () => {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith('workflow-'));
    if (keys.length === 0) {
      message.info('暂无已保存的工作流');
      return;
    }
    // Load the latest saved workflow
    const latest = keys.sort().pop()!;
    try {
      const data = JSON.parse(localStorage.getItem(latest) || '{}');
      useWorkflowStore.getState().loadWorkflow(data);
      message.success(`已加载工作流: ${data.name}`);
    } catch {
      message.error('加载失败');
    }
  };

  const handleSave = () => {
    saveWorkflow();
    message.success('工作流已保存');
  };

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <span className="toolbar-logo">PaiAgent</span>
        <Input
          className="toolbar-name-input"
          value={workflowName}
          onChange={(e) => setWorkflowName(e.target.value)}
          variant="borderless"
          style={{ width: 160, fontWeight: 500 }}
        />
      </div>

      <div className="toolbar-center">
        <Space>
          <Button icon={<PlusOutlined />} onClick={handleNew}>
            新建
          </Button>
          <Button icon={<FolderOpenOutlined />} onClick={handleLoad}>
            加载
          </Button>
          <Button type="primary" icon={<SaveOutlined />} onClick={handleSave}>
            保存
          </Button>
          <Button
            type="primary"
            icon={<BugOutlined />}
            onClick={toggleDebug}
            style={{ background: '#1677ff' }}
          >
            调试
          </Button>
        </Space>
      </div>

      <div className="toolbar-right">
        <Space>
          <UserOutlined />
          <span>admin</span>
          <Button type="text" icon={<LogoutOutlined />}>
            登出
          </Button>
        </Space>
      </div>
    </div>
  );
}
