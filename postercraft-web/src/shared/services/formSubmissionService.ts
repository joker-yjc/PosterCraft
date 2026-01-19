import type { FormSubmission } from '@/shared/types';
export {
  getFormSubmissionsPaginated,
  submitForm,
  deleteFormSubmission,
  batchDeleteFormSubmissions,
} from '@/shared/api/forms';

/**
 * 导出为 CSV 格式
 */
export const exportToCSV = (submissions: FormSubmission[]): string => {
  if (submissions.length === 0) return '';

  // 获取所有字段名（从第一条记录的 formData 中提取）
  const firstData = submissions[0].formData;
  const fieldNames = Object.keys(firstData);

  // CSV 表头
  const headers = ['提交时间', 'IP地址', ...fieldNames].join(',');

  // CSV 数据行
  const rows = submissions.map((item) => {
    const time = new Date(item.createdAt).toLocaleString('zh-CN');
    const ip = item.ipAddress || '-';
    const values = fieldNames.map((field) => {
      const value = item.formData[field];
      // 处理包含逗号的值（用引号包裹）
      const strValue = String(value || '');
      return strValue.includes(',') ? `"${strValue}"` : strValue;
    });
    return [time, ip, ...values].join(',');
  });

  return [headers, ...rows].join('\n');
};

/**
 * 下载 CSV 文件
 */
export const downloadCSV = (csv: string, filename: string) => {
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' }); // 添加 BOM 支持中文
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
