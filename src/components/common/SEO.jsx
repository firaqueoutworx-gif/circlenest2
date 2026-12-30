import { usePageTitle } from '../../hooks/usePageTitle';

export function SEO({ title, description }) {
  usePageTitle(title, description);
  return null;
}
