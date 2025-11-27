import React from 'react';
import { Check, CheckCheck, Clock, AlertCircle } from 'lucide-react';
import type { Message } from '../../lib/mockApi';

interface MessageRowProps {
    message: Message;
    showSender: boolean;
}

export const MessageRow: React.FC<MessageRowProps> = ({ message, showSender }) => {
    const isFromBusiness = message.senderRole === 'business';

    const getStatusIcon = () => {
        switch (message.status) {
            case 'sending':
                return <Clock size={14} className="text-slate-400" />;
            case 'sent':
                return <Check size={14} className="text-slate-400" />;
            case 'delivered':
                return <CheckCheck size={14} className="text-slate-400" />;
            case 'read':
                return <CheckCheck size={14} className="text-blue-500" />;
            case 'failed':
                return <AlertCircle size={14} className="text-red-500" />;
            default:
                return null;
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`flex ${isFromBusiness ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-200`}>
            <div className={`max-w-[70%] ${isFromBusiness ? 'items-end' : 'items-start'} flex flex-col`}>
                {showSender && !isFromBusiness && (
                    <span className="text-xs font-medium text-slate-600 mb-1 px-1">
                        {message.senderName}
                    </span>
                )}

                <div className={`rounded-2xl px-4 py-2.5 ${isFromBusiness
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-900 rounded-bl-sm'
                    }`}>
                    <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>

                    {/* Attachments */}
                    {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-2 space-y-2">
                            {message.attachments.map(attachment => (
                                <div key={attachment.id} className="flex items-center gap-2 text-xs">
                                    {attachment.type.startsWith('image/') ? (
                                        <img
                                            src={attachment.url}
                                            alt={attachment.name}
                                            className="max-w-full rounded-lg"
                                        />
                                    ) : (
                                        <a
                                            href={attachment.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline"
                                        >
                                            📎 {attachment.name}
                                        </a>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Order Link */}
                    {message.orderId && (
                        <div className={`mt-2 text-xs ${isFromBusiness ? 'text-blue-100' : 'text-blue-600'}`}>
                            Order: {message.orderId}
                        </div>
                    )}
                </div>

                <div className={`flex items-center gap-1.5 mt-1 px-1 text-xs text-slate-400`}>
                    <span>{formatTime(message.createdAt)}</span>
                    {isFromBusiness && getStatusIcon()}
                </div>
            </div>
        </div>
    );
};
