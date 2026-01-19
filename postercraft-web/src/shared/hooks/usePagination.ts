import { usePagination as useAhooksPagination } from 'ahooks';
import type { PaginationOptions as AhooksPaginationOptions } from 'ahooks/lib/usePagination/types';
import type { PaginatedData } from '@/shared/types/api';
import { useCallback, useEffect, useRef } from 'react';

type Service<T, P> = (
  page: number,
  pageSize: number,
  params?: P
) => Promise<PaginatedData<T>>;

// P 是业务参数类型
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PaginationOptions<T, P> = Omit<AhooksPaginationOptions<{ total: number; list: T[] }, any>, 'defaultParams'> & {
  defaultParams?: P;
};

// 保持原有的返回结构，以便兼容现有代码，同时利用 ahooks 的能力
interface PaginationResult<T, P> {
  data: T[];
  total: number;
  current: number;
  pageSize: number;
  loading: boolean;
  error: Error | null;
  onChange: (page: number, pageSize: number) => void;
  // 这里的 run 仍然是便捷方法：合并参数并重置到第一页
  run: (params?: Partial<P>) => Promise<void>;
  // 直接暴露 ahooks 的刷新方法
  refresh: () => void;
  refreshAsync: () => Promise<unknown>;
}

export function usePagination<T, P = Record<string, unknown>>(
  service: Service<T, P>,
  options: PaginationOptions<T, P> = {}
): PaginationResult<T, P> {
  const { defaultParams = {} as P, defaultPageSize = 10, ...restOptions } = options;

  const {
    data: ahooksData,
    loading,
    pagination,
    runAsync: ahooksRunAsync,
    refresh,
    refreshAsync,
    error,
    params: currentParams,
  } = useAhooksPagination(
    async ({ current, pageSize, ...restParams }) => {
      const res = await service(current, pageSize, restParams as unknown as P);
      return {
        total: res.total,
        list: res.list,
      };
    },
    {
      defaultPageSize,
      // 透传其他 ahooks 选项
      ...restOptions,
      // 适配 defaultParams：ahooks 期望它是参数数组 [ { current, pageSize, ...params } ]
      defaultParams: [
        {
          current: 1,
          pageSize: defaultPageSize,
          ...defaultParams,
        },
      ],
    }
  );

  const currentParamsRef = useRef(currentParams);
  const paginationRef = useRef(pagination);

  useEffect(() => {
    currentParamsRef.current = currentParams;
  }, [currentParams]);

  useEffect(() => {
    paginationRef.current = pagination;
  }, [pagination]);

  // 封装 run 方法，保持“搜索并重置页码”的语义
  const run = useCallback(async (params?: Partial<P>) => {
    // 获取当前的参数（排除 current 和 pageSize）
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { current: _c, pageSize: _p, ...oldParams } = currentParamsRef.current?.[0] || {};

    // 合并新旧参数
    const newParams = { ...oldParams, ...params };

    // 调用 ahooks 的 runAsync，重置为第一页
    await ahooksRunAsync({
      current: 1,
      pageSize: paginationRef.current.pageSize,
      ...newParams,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
  }, [ahooksRunAsync]);

  return {
    data: ahooksData?.list || [],
    total: ahooksData?.total || 0,
    current: pagination.current,
    pageSize: pagination.pageSize,
    loading,
    error: error as Error | null,
    onChange: pagination.onChange,
    run,
    refresh,
    refreshAsync,
  };
}
