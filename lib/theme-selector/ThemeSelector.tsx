import './styles/theme-selector.scss';
import type { HtmlElementProps } from '@dead-harbour/react-elements/types';
import { Button } from '@dead-harbour/react-elements/buttons';
import { useState } from 'react';

export interface ThemeSelectorProps extends HtmlElementProps<'div'> {
    onThemeChange?: (theme: string) => void;
    onSchemeChange?: (scheme: 'light' | 'dark') => void;
}

export function ThemeSelector({ onThemeChange, onSchemeChange, ...props }: ThemeSelectorProps) {
    const [theme, setTheme] = useState('light');
    const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

    const handleThemeChange = (newTheme: string) => {
        setTheme(newTheme);
        onThemeChange?.(newTheme);
    };

    const handleSchemeToggle = () => {
        const newScheme = colorScheme === 'dark' ? 'light' : 'dark';
        setColorScheme(newScheme);
        onSchemeChange?.(newScheme);
    };

    return (
        <div className='theme-selector-wrapper' {...props}>
            <Button onClick={() => handleThemeChange('light')}>
                {theme}
            </Button>

            <Button onClick={handleSchemeToggle}>
                {colorScheme === 'dark' ? '🌙' : '☀️'}
            </Button>
        </div>
    );
}
