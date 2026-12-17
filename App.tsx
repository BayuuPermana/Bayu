import React from 'react';
import { Outlet } from 'react-router-dom';
import Navigation from './components/Navigation';
import { useTheme } from './hooks/useTheme';
import { useScrollToHash } from './hooks/useScrollToHash';

const App = () => {
    const { theme, toggleTheme } = useTheme();
    useScrollToHash();

    return (
        <div className="min-h-[100dvh] bg-[#fafafa] transition-colors duration-200 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-emerald-500/20">
            <Navigation theme={theme} toggleTheme={toggleTheme} />
            <Outlet />
        </div>
    );
};

export default App;
