import React, { useState, useCallback } from 'react';
import { Search, TrendingUp, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchSuggestion {
    id: string;
    text: string;
    type: 'product' | 'store' | 'category';
    icon?: string;
}

interface SmartSearchProps {
    onSearch: (query: string) => void;
    placeholder?: string;
}

export const SmartSearch: React.FC<SmartSearchProps> = ({
    onSearch,
    placeholder = 'Search for food, groceries, pharmacies...',
}) => {
    const [query, setQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);

    // Mock trending searches
    const trendingSearches: SearchSuggestion[] = [
        { id: '1', text: 'Pizza', type: 'product', icon: '🍕' },
        { id: '2', text: 'Burgers', type: 'product', icon: '🍔' },
        { id: '3', text: 'Sushi', type: 'product', icon: '🍱' },
        { id: '4', text: 'Coffee', type: 'product', icon: '☕' },
    ];

    // Mock recent searches (would come from localStorage)
    const recentSearches: SearchSuggestion[] = [
        { id: 'r1', text: 'Chicken wings', type: 'product' },
        { id: 'r2', text: 'Fresh vegetables', type: 'category' },
    ];

    // Simulate autosuggest
    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (value.length > 0) {
            // Mock suggestions based on query
            const mockSuggestions: SearchSuggestion[] = [
                { id: 's1', text: `${value} near me`, type: 'product' },
                { id: 's2', text: `Best ${value}`, type: 'product' },
                { id: 's3', text: `${value} delivery`, type: 'product' },
            ];
            setSuggestions(mockSuggestions);
        } else {
            setSuggestions([]);
        }
    }, []);

    const handleSuggestionClick = (suggestion: SearchSuggestion) => {
        setQuery(suggestion.text);
        onSearch(suggestion.text);
        setIsFocused(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
            setIsFocused(false);
        }
    };

    const clearSearch = () => {
        setQuery('');
        setSuggestions([]);
    };

    const showSuggestions = isFocused && (query.length > 0 || recentSearches.length > 0);

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit}>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        placeholder={placeholder}
                        className="w-full pl-12 pr-12 py-4 text-base bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all shadow-sm hover:shadow-md"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={clearSearch}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </form>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
                {showSuggestions && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full mt-2 w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50"
                    >
                        {/* Suggestions based on query */}
                        {query.length > 0 && suggestions.length > 0 && (
                            <div className="p-2">
                                <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                                    Suggestions
                                </div>
                                {suggestions.map((suggestion) => (
                                    <button
                                        key={suggestion.id}
                                        onClick={() => handleSuggestionClick(suggestion)}
                                        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors text-left"
                                    >
                                        <Search className="w-4 h-4 text-slate-400" />
                                        <span className="text-slate-900 dark:text-slate-100">{suggestion.text}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Recent Searches */}
                        {query.length === 0 && recentSearches.length > 0 && (
                            <div className="p-2">
                                <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-2">
                                    <Clock className="w-3 h-3" />
                                    Recent
                                </div>
                                {recentSearches.map((search) => (
                                    <button
                                        key={search.id}
                                        onClick={() => handleSuggestionClick(search)}
                                        className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors text-left"
                                    >
                                        <Clock className="w-4 h-4 text-slate-400" />
                                        <span className="text-slate-900 dark:text-slate-100">{search.text}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Trending Searches */}
                        {query.length === 0 && (
                            <div className="p-2 border-t border-slate-100 dark:border-slate-700">
                                <div className="px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-2">
                                    <TrendingUp className="w-3 h-3" />
                                    Trending
                                </div>
                                <div className="flex flex-wrap gap-2 px-3 py-2">
                                    {trendingSearches.map((trend) => (
                                        <button
                                            key={trend.id}
                                            onClick={() => handleSuggestionClick(trend)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-full text-sm text-slate-900 dark:text-slate-100 transition-colors"
                                        >
                                            <span>{trend.icon}</span>
                                            <span>{trend.text}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
