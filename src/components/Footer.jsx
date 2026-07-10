import { useI18n } from '../context/I18nContext';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer style={{
      paddingTop: 40, fontFamily: "'JetBrains Mono',monospace",
      fontSize: 12, color: 'var(--muted)'
    }}>
      {t.footer}
    </footer>
  );
}
