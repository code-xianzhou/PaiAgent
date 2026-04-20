import { useState, useRef, useEffect } from 'react';
import { Drawer, Input, Button, Spin, Typography } from 'antd';
import { SendOutlined, ClearOutlined, SoundOutlined, PauseCircleOutlined } from '@ant-design/icons';
import { useWorkflowStore } from '../store/workflowStore';

const { Text } = Typography;

export default function DebugDrawer() {
  const { debugOpen, toggleDebug, debugMessages, debugRunning, sendDebugMessage, clearDebugMessages } =
    useWorkflowStore();
  const [inputValue, setInputValue] = useState('');
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [debugMessages]);

  const handleSend = () => {
    if (!inputValue.trim() || debugRunning) return;
    sendDebugMessage(inputValue.trim());
    setInputValue('');
  };

  const toggleAudio = (msgTimestamp: string) => {
    if (playingAudio === msgTimestamp) {
      setPlayingAudio(null);
    } else {
      setPlayingAudio(msgTimestamp);
      // Simulate audio playback duration
      setTimeout(() => setPlayingAudio(null), 5000);
    }
  };

  return (
    <Drawer
      title="工作流调试"
      placement="right"
      width={420}
      open={debugOpen}
      onClose={toggleDebug}
      extra={
        <Button size="small" icon={<ClearOutlined />} onClick={clearDebugMessages}>
          清空
        </Button>
      }
    >
      <div className="debug-messages">
        {debugMessages.length === 0 && (
          <div className="debug-empty">
            <Text type="secondary">输入文字开始测试工作流</Text>
          </div>
        )}
        {debugMessages.map((msg, idx) => (
          <div key={idx} className={`debug-msg debug-msg-${msg.role}`}>
            <div className="debug-msg-header">
              <Text strong style={{ fontSize: 12 }}>
                {msg.role === 'user' ? '用户' : msg.role === 'system' ? '系统' : 'AI'}
              </Text>
              <Text type="secondary" style={{ fontSize: 11 }}>
                {new Date(msg.timestamp).toLocaleTimeString()}
              </Text>
            </div>
            <div className="debug-msg-content">
              {msg.content}
              {msg.audioUrl && (
                <div className="debug-audio-player">
                  <Button
                    type="primary"
                    shape="round"
                    icon={playingAudio === String(msg.timestamp) ? <PauseCircleOutlined /> : <SoundOutlined />}
                    onClick={() => toggleAudio(String(msg.timestamp))}
                    style={{ marginTop: 8 }}
                  >
                    {playingAudio === String(msg.timestamp) ? '暂停播放' : '播放音频'}
                  </Button>
                  {playingAudio === String(msg.timestamp) && (
                    <div className="audio-wave">
                      <span /><span /><span /><span /><span />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {debugRunning && (
          <div className="debug-loading">
            <Spin size="small" />
            <Text type="secondary" style={{ marginLeft: 8 }}>工作流执行中...</Text>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="debug-input">
        <Input.TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入测试内容..."
          autoSize={{ minRows: 2, maxRows: 4 }}
          onPressEnter={(e) => {
            if (!e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          disabled={debugRunning}
        />
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSend}
          loading={debugRunning}
          style={{ marginTop: 8, width: '100%' }}
        >
          发送测试
        </Button>
      </div>
    </Drawer>
  );
}
