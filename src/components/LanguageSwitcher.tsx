import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@nextui-org/react';
import { FaGlobe } from 'react-icons/fa';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className }) => {
  const { i18n } = useTranslation();

  const changeLanguage = () => {
    const nextLang = i18n.language === 'zh-CN' ? 'en-US' : 'zh-CN';
    i18n.changeLanguage(nextLang);
  };

  const getCurrentLanguageLabel = () => {
    return i18n.language === 'zh-CN' ? '🇨🇳 简体中文' : '🇺🇸 English';
  };

  return (
    <div className={className}>
      <Button 
        variant="ghost" 
        size="sm" 
        startContent={<FaGlobe />}
        className="min-w-0"
        onClick={changeLanguage}
      >
        {getCurrentLanguageLabel()}
      </Button>
    </div>
  );
};

export default LanguageSwitcher;