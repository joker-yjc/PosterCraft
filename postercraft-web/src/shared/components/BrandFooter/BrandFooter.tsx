import type { BrandConfig } from '@/shared/types';
import { DEFAULT_BRAND_CONFIG } from '@/shared/types';
import styles from './BrandFooter.module.scss';

interface Props {
  config?: Partial<BrandConfig>;
  className?: string;
}

export const BrandFooter = ({ config, className }: Props) => {
  const brandConfig = { ...DEFAULT_BRAND_CONFIG, ...config };

  const renderContent = () => {
    // 如果有自定义文本，直接使用
    if (brandConfig.customText) {
      return <span className={styles.text}>{brandConfig.customText}</span>;
    }

    // 否则使用默认格式
    const prefix = brandConfig.showPoweredBy ? 'Powered by ' : '';

    return (
      <span className={styles.text}>
        {prefix}
        {brandConfig.logo && (
          <img
            src={brandConfig.logo}
            alt={brandConfig.name}
            className={styles.logo}
          />
        )}
        {brandConfig.name}
      </span>
    );
  };

  const content = renderContent();

  // 如果有链接，包裹在 a 标签中
  if (brandConfig.link) {
    return (
      <footer className={`${styles.footer} ${className || ''}`}>
        <a
          href={brandConfig.link}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      </footer>
    );
  }

  // 否则直接渲染
  return (
    <footer className={`${styles.footer} ${className || ''}`}>
      {content}
    </footer>
  );
};
