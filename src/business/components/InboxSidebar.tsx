import React from 'react';
import { Filter, Pin, AlertCircle } from 'lucide-react';
import type { Conversation } from '../../lib/mockApi';

interface InboxSidebarProps {
    conversations: Conversation[];
    selectedId: string | null;
    onSelect: (id: string) => void;
    filter: string;
    onFilterChange: (filter: string) => void;
    loading: boolean;
}

export const InboxSidebar: React.FC<InboxSidebarProps> = ({
    conversations,
    selectedId,
    onSelect,
    filter,
    onFilterChange,
    loading
}) => {
    const filters = [
        { value: 'all', label: 'All' },
        { value: 'unread', label: 'Unread' },
        { value: 'archived', label: 'Archived' }
    ];

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        if (diffHours < 24) return `${diffHours}h ago`;
        if (diffDays < 7) return `${diffDays}d ago`;
        return date.toLocaleDateString();
    };

    return (
        <div className="flex flex-col h-full">
            {/* Filters */}
            <div className="p-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-slate-400" />
                    <div className="flex gap-2">
                        {filters.map(f => (
                            <button
                                key={f.value}
                                onClick={() => onFilterChange(f.value)}
                                className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${filter === f.value
                                        ? 'bg-primary text-white'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto">
                {loading ? (
                    <div className="p-4 space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="animate-pulse">
                                <div className="flex gap-3">
                                    <div className="w-12 h-12 bg-slate-200 rounded-full" />
                                    <div className="flex-1">
                                        <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
                                        <div className="h-3 bg-slate-200 rounded w-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : conversations.length === 0 ? (
                    <div className="p-8 text-center text-slate-400">
                        <p>No conversations found</p>
                    </div>
                ) : (
                    <div className="divide-y divide-slate-100">
                        {conversations.map(conv => (
                            <button
                                key={conv.id}
                                onClick={() => onSelect(conv.id)}
                                className={`w-full p-4 text-left hover:bg-slate-50 transition-colors relative ${selectedId === conv.id ? 'bg-blue-50 border-l-4 border-primary' : ''
                                    }`}
                            >
                                <div className="flex gap-3">
                                    {/* Avatar */}
                                    <div className="relative flex-shrink-0">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {conv.customerName.charAt(0)}
                                        </div>
                                        {conv.unreadCount > 0 && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                                {conv.unreadCount}
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className={`font-semibold truncate ${conv.unreadCount > 0 ? 'text-slate-900' : 'text-slate-700'
                                                    }`}>
                                                    {conv.customerName}
                                                </h3>
                                                {conv.isPinned && (
                                                    <Pin size={14} className="text-amber-500 flex-shrink-0" />
                                                )}
                                                {conv.isEscalated && (
                                                    <AlertCircle size={14} className="text-red-500 flex-shrink-0" />
                                                )}
                                            </div>
                                            <span className="text-xs text-slate-400 flex-shrink-0">
                                                {formatTime(conv.lastMessageAt)}
                                            </span>
                                        </div>

                                        <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'text-slate-700 font-medium' : 'text-slate-500'
                                            }`}>
                                            {conv.lastMessage || 'No messages yet'}
                                        </p>

                                        {/* Tags */}
                                        {conv.tags.length > 0 && (
                                            <div className="flex gap-1 mt-2 flex-wrap">
                                                {conv.tags.slice(0, 2).map(tag => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-600 rounded"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                                {conv.orderId && (
                                                    <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                                                        {conv.orderId}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
