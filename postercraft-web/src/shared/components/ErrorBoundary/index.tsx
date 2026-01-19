import React, { type ErrorInfo, type ReactNode } from 'react';
import { Button, Result } from 'antd';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.props.onError?.(error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    if (this.props.fallback) return this.props.fallback;

    return (
      <Result
        status="error"
        title="页面出错了"
        subTitle={this.state.error?.message || '抱歉，页面发生异常，请稍后重试'}
        extra={[
          <Button key="reset" onClick={this.handleReset}>
            重试
          </Button>,
          <Button key="reload" type="primary" onClick={this.handleReload}>
            刷新页面
          </Button>,
        ]}
      />
    );
  }
}

export default ErrorBoundary;

