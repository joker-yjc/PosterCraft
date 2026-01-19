import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { AppRouter } from './app/routes';
import ErrorBoundary from '@/shared/components/ErrorBoundary';
import { THEME_PRIMARY_COLOR } from '@/shared/constants';
import './App.css';

function App() {

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: THEME_PRIMARY_COLOR,
        },
      }}
    >
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </ConfigProvider>
  );
}

export default App;
