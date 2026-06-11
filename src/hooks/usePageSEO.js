import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function usePageSEO(pageKey) {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t(`seo.${pageKey}.title`, { defaultValue: t('seo.default.title') });
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        'content',
        t(`seo.${pageKey}.description`, { defaultValue: t('seo.default.description') })
      );
    }
  }, [pageKey, t]);
}
