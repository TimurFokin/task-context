import React, { createContext, useContext } from 'react';

type Theme = 'light' | 'dark';

// Создаем контекст с дефолтным значением 'light'
const ThemeContext = createContext<Theme>('light');

export function ThemeProvider(props: {
    theme: Theme;
    children: React.ReactNode; // лучше использовать ReactNode, чем ReactElement, чтобы можно было оборачивать что угодно
}) {
    return (
        <ThemeContext.Provider value={props.theme}>
            {props.children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): Theme {
    return useContext(ThemeContext);
}
