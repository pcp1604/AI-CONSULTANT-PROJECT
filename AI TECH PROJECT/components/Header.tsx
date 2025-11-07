import React from 'react';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
    return (
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md shadow-md">
            <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
                {/* This empty div acts as a spacer to help center the title */}
                <div className="w-10 h-10"></div>
                <h1 className="text-2xl md:text-3xl font-bold text-black dark:text-white text-center">
                    Manthan Labs
                </h1>
                <ThemeToggle />
            </div>
        </header>
    );
};

export default Header;
