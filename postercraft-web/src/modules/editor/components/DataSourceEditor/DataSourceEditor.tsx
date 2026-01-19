import { useState } from 'react';
import { Radio, Input, Button, Space, Form, Collapse, message } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import type { DataSourceConfig } from '@/shared/types';
import styles from './DataSourceEditor.module.scss';

interface Props {
  value: DataSourceConfig;
  onChange: (config: DataSourceConfig) => void;
}

export const DataSourceEditor = ({ value, onChange }: Props) => {
  const [testLoading, setTestLoading] = useState(false);

  // 添加手动选项
  const handleAddOption = () => {
    const newOptions = [
      ...(value.manualOptions || []),
      { label: `选项${(value.manualOptions?.length || 0) + 1}`, value: `option${(value.manualOptions?.length || 0) + 1}` },
    ];
    onChange({
      ...value,
      manualOptions: newOptions,
    });
  };

  // 删除手动选项
  const handleDeleteOption = (index: number) => {
    const newOptions = [...(value.manualOptions || [])];
    newOptions.splice(index, 1);
    onChange({
      ...value,
      manualOptions: newOptions,
    });
  };

  // 更新手动选项
  const handleUpdateOption = (index: number, field: 'label' | 'value', val: string) => {
    const newOptions = [...(value.manualOptions || [])];
    newOptions[index][field] = val;
    onChange({
      ...value,
      manualOptions: newOptions,
    });
  };

  // 测试接口
  const handleTestApi = async () => {
    if (!value.apiConfig?.url) {
      message.warning('请先填写接口地址');
      return;
    }

    setTestLoading(true);
    try {
      const { url, method = 'GET', params, dataMapping } = value.apiConfig;

      const fetchOptions: RequestInit = {
        method,
        headers: { 'Content-Type': 'application/json' },
      };

      let fetchUrl = url;
      if (method === 'GET' && params) {
        const queryString = new URLSearchParams(
          Object.entries(params).reduce<Record<string, string>>((acc, [key, val]) => {
            if (val === undefined || val === null) return acc;
            acc[key] = String(val);
            return acc;
          }, {})
        ).toString();
        fetchUrl = `${url}?${queryString}`;
      } else if (method === 'POST' && params) {
        fetchOptions.body = JSON.stringify(params);
      }

      const response = await fetch(fetchUrl, fetchOptions);
      const data = await response.json();

      // 解析数据
      let list: unknown = data;
      if (dataMapping?.dataPath) {
        const paths = dataMapping.dataPath.split('.');
        for (const path of paths) {
          if (list && typeof list === 'object' && path in (list as Record<string, unknown>)) {
            list = (list as Record<string, unknown>)[path];
          } else {
            list = undefined;
          }
        }
      }

      if (!Array.isArray(list)) {
        throw new Error('接口返回数据格式不正确，需要返回数组');
      }

      message.success(`接口测试成功！获取到 ${list.length} 条数据`);
      console.log('接口数据预览：', list.slice(0, 5));
    } catch (error: unknown) {
      const err = error instanceof Error ? error : new Error('接口测试失败');
      message.error(`接口测试失败：${err.message}`);
    } finally {
      setTestLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.typeSelector}>
        <span className={styles.label}>数据来源</span>
        <Radio.Group
          size="small"
          value={value.type}
          onChange={(e) => onChange({ ...value, type: e.target.value })}
        >
          <Radio.Button value="manual">手动添加</Radio.Button>
          <Radio.Button value="api">接口获取</Radio.Button>
        </Radio.Group>
      </div>

      {value.type === 'manual' ? (
        <div className={styles.manualOptions}>
          <div className={styles.optionsList}>
            {(value.manualOptions || []).map((opt, index) => (
              <div key={index} className={styles.optionItem}>
                <Input
                  size="small"
                  placeholder="显示文本"
                  value={opt.label}
                  onChange={(e) => handleUpdateOption(index, 'label', e.target.value)}
                  style={{ flex: 1 }}
                />
                <Input
                  size="small"
                  placeholder="选项值"
                  value={opt.value}
                  onChange={(e) => handleUpdateOption(index, 'value', e.target.value)}
                  style={{ flex: 1 }}
                />
                <Button
                  size="small"
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDeleteOption(index)}
                />
              </div>
            ))}
          </div>
          <Button
            size="small"
            type="dashed"
            block
            icon={<PlusOutlined />}
            onClick={handleAddOption}
          >
            添加选项
          </Button>
        </div>
      ) : (
        <div className={styles.apiConfig}>
          <Form size="small" layout="vertical">
            <Form.Item label="接口地址" style={{ marginBottom: 12 }}>
              <Input
                placeholder="https://api.example.com/options"
                value={value.apiConfig?.url}
                onChange={(e) =>
                  onChange({
                    ...value,
                    apiConfig: { ...(value.apiConfig ?? { url: '' }), url: e.target.value },
                  })
                }
              />
            </Form.Item>

            <Form.Item label="请求方法" style={{ marginBottom: 12 }}>
              <Radio.Group
                value={value.apiConfig?.method || 'GET'}
                onChange={(e) =>
                  onChange({
                    ...value,
                    apiConfig: { ...(value.apiConfig ?? { url: '' }), method: e.target.value },
                  })
                }
              >
                <Radio.Button value="GET">GET</Radio.Button>
                <Radio.Button value="POST">POST</Radio.Button>
              </Radio.Group>
            </Form.Item>

            <Collapse
              size="small"
              items={[
                {
                  key: 'advanced',
                  label: '高级配置',
                  children: (
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Form.Item label="数据路径" style={{ marginBottom: 8 }}>
                        <Input
                          size="small"
                          placeholder="data.list (可选)"
                          value={value.apiConfig?.dataMapping?.dataPath}
                          onChange={(e) =>
                            onChange({
                              ...value,
                              apiConfig: {
                                ...(value.apiConfig ?? { url: '' }),
                                dataMapping: {
                                  ...(value.apiConfig?.dataMapping ?? {
                                    labelField: 'label',
                                    valueField: 'value',
                                  }),
                                  dataPath: e.target.value,
                                  labelField: value.apiConfig?.dataMapping?.labelField || 'label',
                                  valueField: value.apiConfig?.dataMapping?.valueField || 'value',
                                },
                              },
                            })
                          }
                        />
                      </Form.Item>
                      <Form.Item label="Label 字段名" style={{ marginBottom: 8 }}>
                        <Input
                          size="small"
                          placeholder="label"
                          value={value.apiConfig?.dataMapping?.labelField || 'label'}
                          onChange={(e) =>
                            onChange({
                              ...value,
                              apiConfig: {
                                ...(value.apiConfig ?? { url: '' }),
                                dataMapping: {
                                  ...(value.apiConfig?.dataMapping ?? {
                                    labelField: 'label',
                                    valueField: 'value',
                                  }),
                                  dataPath: value.apiConfig?.dataMapping?.dataPath,
                                  labelField: e.target.value,
                                  valueField: value.apiConfig?.dataMapping?.valueField || 'value',
                                },
                              },
                            })
                          }
                        />
                      </Form.Item>
                      <Form.Item label="Value 字段名" style={{ marginBottom: 0 }}>
                        <Input
                          size="small"
                          placeholder="value"
                          value={value.apiConfig?.dataMapping?.valueField || 'value'}
                          onChange={(e) =>
                            onChange({
                              ...value,
                              apiConfig: {
                                ...(value.apiConfig ?? { url: '' }),
                                dataMapping: {
                                  ...(value.apiConfig?.dataMapping ?? {
                                    labelField: 'label',
                                    valueField: 'value',
                                  }),
                                  dataPath: value.apiConfig?.dataMapping?.dataPath,
                                  labelField: value.apiConfig?.dataMapping?.labelField || 'label',
                                  valueField: e.target.value,
                                },
                              },
                            })
                          }
                        />
                      </Form.Item>
                    </Space>
                  ),
                },
              ]}
            />

            <Button
              size="small"
              type="primary"
              block
              loading={testLoading}
              onClick={handleTestApi}
              style={{ marginTop: 12 }}
            >
              测试接口
            </Button>
          </Form>
        </div>
      )}
    </div>
  );
};
