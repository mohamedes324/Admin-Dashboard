import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AppRouter } from './router';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Sync direction on mount and language change
    const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', i18n.language);
  }, [i18n.language]);

  return <AppRouter />;
}

export default App;
