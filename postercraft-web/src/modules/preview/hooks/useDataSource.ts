import { useState, useEffect, useCallback } from 'react';
import type { DataSourceConfig } from '@/shared/types';

interface UseDataSourceOptions {
  config: DataSourceConfig;
  /** 是否自动加载（仅对 api 类型有效） */
  autoLoad?: boolean;
}

interface UseDataSourceResult {
  options: { label: string; value: string }[];
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

/**
 * 数据源 Hook
 * 根据配置获取选项数据
 */
export const useDataSource = ({
  config,
  autoLoad = true,
}: UseDataSourceOptions): UseDataSourceResult => {
  const [options, setOptions] = useState<{ label: string; value: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (config.type === 'manual') {
      setOptions(config.manualOptions || []);
      return;
    }

    if (!config.apiConfig?.url) {
      setError('未配置接口地址');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { url, method = 'GET', params, dataMapping } = config.apiConfig;

      const fetchOptions: RequestInit = {
        method,
        headers: { 'Content-Type': 'application/json' },
      };

      let fetchUrl = url;
      if (method === 'GET' && params) {
        const queryString = new URLSearchParams(
          Object.entries(params).reduce<Record<string, string>>((acc, [key, value]) => {
            if (value === undefined || value === null) return acc;
            acc[key] = String(value);
            return acc;
          }, {})
        ).toString();
        fetchUrl = `${url}?${queryString}`;
      } else if (method === 'POST' && params) {
        fetchOptions.body = JSON.stringify(params);
      }

      const response = await fetch(fetchUrl, fetchOptions);
      if (!response.ok) {
        throw new Error(`接口请求失败: ${response.status}`);
      }

      const data = await response.json();

      // 解析数据路径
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

      // 映射字段
      const labelField = dataMapping?.labelField || 'label';
      const valueField = dataMapping?.valueField || 'value';

      const mappedOptions = (list as Array<Record<string, unknown>>).map((item) => ({
        label: String(item[labelField] ?? ''),
        value: String(item[valueField] ?? ''),
      }));

      setOptions(mappedOptions);
    } catch (err: unknown) {
      const errorObj = err instanceof Error ? err : new Error('数据加载失败');
      setError(errorObj.message);
      console.error('数据源加载失败:', errorObj);
    } finally {
      setLoading(false);
    }
  }, [config]);

  useEffect(() => {
    if (autoLoad) {
      fetchData();
    }
  }, [autoLoad, fetchData]);

  return {
    options,
    loading,
    error,
    refresh: fetchData,
  };
};
