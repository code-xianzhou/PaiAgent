import { ReactFlowProvider } from '@xyflow/react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import Toolbar from './components/toolbar/Toolbar';
import NodeLibrary from './components/panels/NodeLibrary';
import FlowCanvas from './components/FlowCanvas';
import NodeConfigPanel from './components/panels/NodeConfigPanel';
import DebugDrawer from './components/DebugDrawer';
import { useWorkflowStore } from './store/workflowStore';

export default function App() {
  const selectedNodeId = useWorkflowStore((s) => s.selectedNodeId);

  return (
    <ConfigProvider locale={zhCN}>
      <ReactFlowProvider>
        <div className="app-container">
          <Toolbar />
          <div className="app-body">
            <NodeLibrary />
            <FlowCanvas />
            {selectedNodeId && <NodeConfigPanel />}
          </div>
          <DebugDrawer />
        </div>
      </ReactFlowProvider>
    </ConfigProvider>
  );
}
