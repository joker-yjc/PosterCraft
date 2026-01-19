import React, { type ReactNode } from 'react';
import { Spin, Empty, Card, Result, Button } from 'antd';

export interface DataStateWrapperProps {
  /**
   * 是否加载中
   */
  loading?: boolean;
  /**
   * 是否发生错误
   */
  error?: Error | null;
  /**
   * 是否为空数据
   * 如果不传，可以通过判断 children 是否为 null/undefined 来自动推断（但不推荐，建议显式传递）
   */
  empty?: boolean;
  /**
   * 空状态配置
   */
  emptyConfig?: {
    description?: ReactNode;
    image?: ReactNode;
    extra?: ReactNode;
    fullscreen?: boolean; // 是否全屏显示
  };
  /**
   * 加载状态配置
   */
  loadingConfig?: {
    tip?: string;
    height?: number | string;
    fullscreen?: boolean; // 是否全屏显示
  };
  /**
   * 错误状态配置
   */
  errorConfig?: {
    title?: ReactNode;
    subTitle?: ReactNode;
    onRetry?: () => void;
    fullscreen?: boolean; // 是否全屏显示
  };
  /**
   * 正常渲染的内容
   */
  children: ReactNode;
}

/**
 * 数据状态包装组件
 * 统一处理 Loading、Error、Empty 状态的渲染
 */
const DataStateWrapper: React.FC<DataStateWrapperProps> = ({
  loading = false,
  error = null,
  empty = false,
  emptyConfig,
  loadingConfig,
  errorConfig,
  children,
}) => {
  // 1. 处理加载状态
  if (loading) {
    const containerStyle: React.CSSProperties = loadingConfig?.fullscreen
      ? {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        width: '100%',
        background: '#fff',
      }
      : {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: loadingConfig?.height || 300,
        width: '100%',
        padding: 40,
      };

    return (
      <div style={containerStyle}>
        <Spin size="large" tip={loadingConfig?.tip} />
      </div>
    );
  }

  // 2. 处理错误状态
  if (error) {
    const resultStyle: React.CSSProperties = errorConfig?.fullscreen
      ? {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#fff',
      }
      : {};

    return (
      <div style={resultStyle}>
        <Card bordered={false}>
          <Result
            status="error"
            title={errorConfig?.title || '加载失败'}
            subTitle={errorConfig?.subTitle || error.message || '抱歉，数据加载出现问题，请稍后重试'}
            extra={
              errorConfig?.onRetry && (
                <Button type="primary" onClick={errorConfig.onRetry}>
                  重试
                </Button>
              )
            }
          />
        </Card>
      </div>
    );
  }

  // 3. 处理空状态
  if (empty) {
    const emptyStyle: React.CSSProperties = emptyConfig?.fullscreen
      ? {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#fff',
      }
      : {};

    return (
      <div style={emptyStyle}>
        <Card bordered={false}>
          <Empty
            image={emptyConfig?.image || Empty.PRESENTED_IMAGE_SIMPLE}
            description={emptyConfig?.description || '暂无数据'}
          >
            {emptyConfig?.extra}
          </Empty>
        </Card>
      </div>
    );
  }

  // 4. 正常渲染内容
  return <>{children}</>;
};

export default DataStateWrapper;
