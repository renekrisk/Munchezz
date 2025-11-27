import React, { useState, useEffect } from 'react';
import { Search, MessageSquare } from 'lucide-react';
import { mockApi } from '../../lib/mockApi';
import type { Conversation } from '../../lib/mockApi';
import { Input } from '../../shared/Input';
import { InboxSidebar } from '../components/InboxSidebar';
import { ConversationThread } from '../components/ConversationThread';

export const MessagesPage: React.FC = () => {
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<string>('all');
    const [isMobileView, setIsMobileView] = useState(false);

    useEffect(() => {
        loadConversations();

        // Check if mobile view
        const checkMobile = () => setIsMobileView(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, [filter, searchQuery]);

    const loadConversations = async () => {
        setLoading(true);
        try {
            const filters: any = {};
            if (filter !== 'all') filters.status = filter;
            if (searchQuery) filters.search = searchQuery;

            const data = await mockApi.getConversations('store1', filters);
            setConversations(data);

            if (!selectedConversationId && data.length > 0) {
                setSelectedConversationId(data[0].id);
            }
        } catch (error) {
            console.error('Failed to load conversations:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleConversationSelect = (id: string) => {
        setSelectedConversationId(id);
    };

    const handleConversationUpdate = () => {
        loadConversations();
    };

    const handleBackToList = () => {
        setSelectedConversationId(null);
    };

    const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0);
    const showThread = selectedConversationId && (!isMobileView || selectedConversationId);

    return (
        <div className="h-[calc(100vh-8rem)]">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-4 mb-4 sm:mb-6 rounded-t-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <MessageSquare className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-lg sm:text-xl font-bold text-slate-900">Messages</h1>
                            <p className="text-xs sm:text-sm text-slate-500">
                                {totalUnread > 0 ? `${totalUnread} unread message${totalUnread > 1 ? 's' : ''}` : 'All caught up'}
                            </p>
                        </div>
                    </div>

                    {/* Search - Desktop only */}
                    <div className="hidden lg:block w-80">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <Input
                                type="text"
                                placeholder="Search conversations..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 bg-slate-50 border-slate-200"
                            />
                        </div>
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="lg:hidden mt-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <Input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 text-sm bg-slate-50 border-slate-200"
                        />
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="h-[calc(100%-5rem)] flex gap-4 sm:gap-6">
                {/* Inbox Sidebar - Hidden on mobile when thread is selected */}
                <div className={`${isMobileView && selectedConversationId ? 'hidden' : 'flex'
                    } flex-col w-full lg:w-80 xl:w-96 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden`}>
                    <InboxSidebar
                        conversations={conversations}
                        selectedId={selectedConversationId}
                        onSelect={handleConversationSelect}
                        filter={filter}
                        onFilterChange={setFilter}
                        loading={loading}
                    />
                </div>

                {/* Conversation Thread - Full width on mobile when selected */}
                {showThread && (
                    <div className={`${isMobileView ? 'w-full' : 'flex-1'
                        } bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col`}>
                        <ConversationThread
                            conversationId={selectedConversationId}
                            onUpdate={handleConversationUpdate}
                            onBack={isMobileView ? handleBackToList : undefined}
                        />
                    </div>
                )}

                {/* Empty State - Desktop only when no conversation selected */}
                {!selectedConversationId && !isMobileView && (
                    <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MessageSquare className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900 mb-2">No conversation selected</h3>
                            <p className="text-sm text-slate-500">Choose a conversation from the list to start messaging</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
