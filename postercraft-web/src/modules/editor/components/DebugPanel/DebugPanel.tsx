import { useState } from 'react';
import { Modal, Button, Typography, message, Input } from 'antd';
import {
  BugOutlined,
  CopyOutlined,
  ImportOutlined
} from '@ant-design/icons';
import { useEditorStore } from '../../store/editorStore';
import styles from './DebugPanel.module.scss';

const { Paragraph, Text } = Typography;
const { TextArea } = Input;

/**
 * 调试面板 - 显示画布 JSON 数据
 */
export const DebugPanel = () => {
  const [visible, setVisible] = useState(false);
  const [importModalVisible, setImportModalVisible] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const { getCanvasData, loadCanvasData } = useEditorStore();

  const handleOpen = () => {
    setVisible(true);
  };

  const handleClose = () => {
    setVisible(false);
  };

  const canvasData = getCanvasData();
  const jsonString = JSON.stringify(canvasData, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    message.success('已复制到剪贴板');
  };

  const handleOpenImportModal = () => {
    setJsonInput(jsonString); // 预填充当前 JSON
    setImportModalVisible(true);
  };

  const handleImportCancel = () => {
    setImportModalVisible(false);
    setJsonInput('');
  };

  const handleImportConfirm = () => {
    try {
      // 验证 JSON 格式
      const parsedData = JSON.parse(jsonInput);

      // 基本结构验证
      if (!parsedData.canvas || !parsedData.elements || !Array.isArray(parsedData.elements)) {
        throw new Error('JSON 结构不正确，必须包含 canvas 和 elements 字段');
      }

      // 加载数据到画布
      loadCanvasData(parsedData);

      message.success('画布数据已更新');
      setImportModalVisible(false);
      setJsonInput('');
    } catch (err) {
      if (err instanceof SyntaxError) {
        message.error('JSON 格式错误，请检查语法');
      } else if (err instanceof Error) {
        message.error(err.message);
      } else {
        message.error('导入失败');
      }
    }
  };

  const handlePasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setJsonInput(text);
      message.success('已粘贴剪贴板内容');
    } catch {
      message.error('读取剪贴板失败，请手动粘贴');
    }
  };

  return (
    <>
      {/* 悬浮调试按钮 */}
      <div className={styles.debugButton} onClick={handleOpen}>
        <BugOutlined style={{ fontSize: 20 }} />
      </div>

      {/* 调试面板弹窗 */}
      <Modal
        title="调试面板 - 画布数据"
        open={visible}
        onCancel={handleClose}
        width={800}
        footer={[
          <Button key="import" icon={<ImportOutlined />} onClick={handleOpenImportModal}>
            导入 JSON
          </Button>,
          <Button key="copy" icon={<CopyOutlined />} onClick={handleCopy}>
            复制 JSON
          </Button>,
          <Button key="close" type="primary" onClick={handleClose}>
            关闭
          </Button>,
        ]}
      >
        <div className={styles.content}>
          <Paragraph>
            <strong>画布尺寸：</strong> {canvasData.canvas.width} × {canvasData.canvas.height}
          </Paragraph>
          <Paragraph>
            <strong>元素数量：</strong> {canvasData.elements.length}
          </Paragraph>
          <Paragraph>
            <strong>背景颜色：</strong> {canvasData.canvas.background}
          </Paragraph>

          <div className={styles.jsonWrapper}>
            <pre className={styles.jsonContent}>{jsonString}</pre>
          </div>
        </div>
      </Modal>

      {/* 导入 JSON 弹窗 */}
      <Modal
        title="导入 JSON 数据"
        open={importModalVisible}
        onCancel={handleImportCancel}
        onOk={handleImportConfirm}
        width={800}
        okText="导入"
        cancelText="取消"
      >
        <div className={styles.importContent}>
          <Paragraph>
            <Text type="warning">⚠️ 导入 JSON 将替换当前画布的所有内容，请确保数据格式正确。</Text>
          </Paragraph>

          <div className={styles.inputActions}>
            <Button
              icon={<CopyOutlined />}
              onClick={handlePasteFromClipboard}
              size="small"
            >
              从剪贴板粘贴
            </Button>
          </div>

          <TextArea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder="请粘贴或输入 JSON 数据..."
            rows={20}
            className={styles.jsonInput}
          />

          <Paragraph style={{ marginTop: 16 }}>
            <Text type="secondary">
              必须包含以下字段：
              <br />
              - <code>canvas</code>: 画布配置（width, height, background）
              <br />
              - <code>elements</code>: 元素数组
            </Text>
          </Paragraph>
        </div>
      </Modal>
    </>
  );
};
