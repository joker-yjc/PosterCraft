import { Modal, Radio, Slider, Space, message } from 'antd';
import { useState } from 'react';
import type { RadioChangeEvent } from 'antd';

interface Props {
  open: boolean;
  onClose: () => void;
  onExport: (format: 'png' | 'jpg', scale: number, quality: number) => Promise<void>;
}

export const ExportImageModal = ({ open, onClose, onExport }: Props) => {
  const [format, setFormat] = useState<'png' | 'jpg'>('png');
  const [scale, setScale] = useState(2);
  const [quality, setQuality] = useState(0.9);
  const [loading, setLoading] = useState(false);

  const handleFormatChange = (e: RadioChangeEvent) => {
    setFormat(e.target.value);
  };

  const handleExport = async () => {
    setLoading(true);
    try {
      await onExport(format, scale, quality);
      message.success('导出成功');
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      message.error('导出失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Modal
      title="导出图片"
      open={open}
      onOk={handleExport}
      onCancel={handleCancel}
      confirmLoading={loading}
      okText="导出"
      cancelText="取消"
      width={500}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {/* 图片格式 */}
        <div>
          <div style={{ marginBottom: 12, fontWeight: 500 }}>图片格式</div>
          <Radio.Group value={format} onChange={handleFormatChange}>
            <Radio value="png">PNG（透明背景支持，文件较大）</Radio>
            <Radio value="jpg">JPG（文件较小）</Radio>
          </Radio.Group>
        </div>

        {/* 导出倍率 */}
        <div>
          <div style={{ marginBottom: 12, fontWeight: 500 }}>
            导出倍率：{scale}x
          </div>
          <Slider
            min={1}
            max={4}
            step={1}
            value={scale}
            onChange={setScale}
            marks={{
              1: '1x',
              2: '2x',
              3: '3x',
              4: '4x',
            }}
          />
          <div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
            倍率越高，图片越清晰，但文件也越大
          </div>
        </div>

        {/* 图片质量（仅 JPG） */}
        {format === 'jpg' && (
          <div>
            <div style={{ marginBottom: 12, fontWeight: 500 }}>
              图片质量：{Math.round(quality * 100)}%
            </div>
            <Slider
              min={0.5}
              max={1}
              step={0.1}
              value={quality}
              onChange={setQuality}
              marks={{
                0.5: '50%',
                0.7: '70%',
                0.9: '90%',
                1: '100%',
              }}
            />
            <div style={{ fontSize: 12, color: '#999', marginTop: 8 }}>
              质量越高，图片越清晰，但文件也越大
            </div>
          </div>
        )}
      </Space>
    </Modal>
  );
};
