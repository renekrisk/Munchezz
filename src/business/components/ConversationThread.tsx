import React, { useState, useEffect, useRef } from 'react';
import { Phone, MoreVertical, AlertTriangle, Archive, Pin, ArrowLeft } from 'lucide-react';
import { mockApi } from '../../lib/mockApi';
import type { Conversation, Message } from '../../lib/mockApi';
import { MessageRow } from './MessageRow';
import { MessageComposer } from './MessageComposer';
import { wsClient } from '../../lib/wsClient';

interface ConversationThreadProps {
    conversationId: string;
    onUpdate: () => void;
    onBack?: () => void;
}

export const ConversationThread: React.FC<ConversationThreadProps> = ({ conversationId, onUpdate, onBack }) => {
    const [conversation, setConversation] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [typingUser, setTypingUser] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        loadConversation();

        // Subscribe to WebSocket events
        const handleNewMessage = (payload: any) => {
            if (payload.conversationId === conversationId) {
                setMessages(prev => [...prev, payload.message]);
                scrollToBottom();
            }
        };

        const handleTypingStart = (payload: any) => {
            if (payload.conversationId === conversationId) {
                setTypingUser(payload.senderName);
            }
        };

        const handleTypingStop = (payload: any) => {
            if (payload.conversationId === conversationId) {
                setTypingUser(null);
            }
        };

        wsClient.on('message.new', handleNewMessage);
        wsClient.on('typing.start', handleTypingStart);
        wsClient.on('typing.stop', handleTypingStop);

        return () => {
            wsClient.off('message.new', handleNewMessage);
            wsClient.off('typing.start', handleTypingStart);
            wsClient.off('typing.stop', handleTypingStop);
        };
    }, [conversationId]);

    const loadConversation = async () => {
        setLoading(true);
        try {
            const data = await mockApi.getConversation(conversationId);
            setConversation(data.conversation);
            setMessages(data.messages);
            scrollToBottom();
        } catch (error) {
            console.error('Failed to load conversation:', error);
        } finally {
            setLoading(false);
        }
    };

    const scrollToBottom = () => {
        setTimeout(() => {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const handleSendMessage = async (text: string, attachments?: any[]) => {
        try {
            const newMessage = await mockApi.sendMessage(conversationId, text, attachments);
            setMessages(prev => [...prev, newMessage]);
            scrollToBottom();
            onUpdate();

            // Simulate delivery status updates
            wsClient.simulateMessageDelivery(newMessage.id, conversationId);
        } catch (error) {
            console.error('Failed to send message:', error);
            alert('Failed to send message. Please try again.');
        }
    };

    const handleEscalate = async () => {
        if (!conversation) return;
        try {
            await mockApi.escalateConversation(conversationId);
            alert('Conversation escalated to admin');
            onUpdate();
            loadConversation();
        } catch (error) {
            console.error('Failed to escalate:', error);
        }
    };

    const handlePin = async () => {
        if (!conversation) return;
        try {
            await mockApi.updateConversation(conversationId, { isPinned: !conversation.isPinned });
            onUpdate();
            loadConversation();
        } catch (error) {
            console.error('Failed to pin:', error);
        }
    };

    const handleArchive = async () => {
        if (!conversation) return;
        try {
            await mockApi.updateConversation(conversationId, {
                status: conversation.status === 'archived' ? 'active' : 'archived'
            });
            onUpdate();
            loadConversation();
        } catch (error) {
            console.error('Failed to archive:', error);
        }
    };

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-slate-400">Loading conversation...</div>
            </div>
        );
    }

    if (!conversation) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-slate-400">Conversation not found</div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Thread Header */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-200 bg-white flex-shrink-0">
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                        {onBack && (
                            <button
                                onClick={onBack}
                                className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors flex-shrink-0"
                                aria-label="Back to conversations"
                            >
                                <ArrowLeft size={20} />
                            </button>
                        )}
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0">
                            {conversation.customerName.charAt(0)}
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-bold text-slate-900 text-sm sm:text-base truncate">{conversation.customerName}</h2>
                            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                                {conversation.customerPhone && (
                                    <span className="flex items-center gap-1 truncate">
                                        <Phone size={12} className="flex-shrink-0" />
                                        <span className="hidden sm:inline truncate">{conversation.customerPhone}</span>
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                        <button
                            onClick={handlePin}
                            className={`p-2 rounded-lg transition-colors ${conversation.isPinned ? 'bg-amber-100 text-amber-600' : 'hover:bg-slate-100 text-slate-600'
                                }`}
                            title="Pin conversation"
                        >
                            <Pin size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </button>
                        <button
                            onClick={handleArchive}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
                            title="Archive conversation"
                        >
                            <Archive size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </button>
                        <button
                            onClick={handleEscalate}
                            className={`p-2 rounded-lg transition-colors ${conversation.isEscalated ? 'bg-red-100 text-red-600' : 'hover:bg-slate-100 text-slate-600'
                                }`}
                            title="Escalate to admin"
                        >
                            <AlertTriangle size={16} className="sm:w-[18px] sm:h-[18px]" />
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 hidden sm:block">
                            <MoreVertical size={18} />
                        </button>
                    </div>
                </div>

                {/* Order Link */}
                {conversation.orderId && (
                    <div className="mt-3 p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-xs sm:text-sm text-blue-900">
                            <strong>Linked Order:</strong> {conversation.orderId}
                        </p>
                    </div>
                )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4 bg-slate-50">
                {messages.map((message, index) => {
                    const prevMessage = messages[index - 1];
                    const showSender = !prevMessage || prevMessage.senderId !== message.senderId;

                    return (
                        <MessageRow
                            key={message.id}
                            message={message}
                            showSender={showSender}
                        />
                    );
                })}

                {/* Typing Indicator */}
                {typingUser && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 italic">
                        <div className="flex gap-1">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span>{typingUser} is typing...</span>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <MessageComposer onSend={handleSendMessage} conversationId={conversationId} />
        </div>
    );
};
