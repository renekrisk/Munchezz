import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, Zap, X } from 'lucide-react';
import { Button } from '../../shared/Button';
import { mockApi } from '../../lib/mockApi';
import type { CannedReply, Attachment } from '../../lib/mockApi';
import { AttachmentUpload } from './AttachmentUpload';

interface MessageComposerProps {
    onSend: (text: string, attachments?: Attachment[]) => void;
    conversationId: string;
}

const COMMON_EMOJIS = ['😊', '👍', '❤️', '😂', '🙏', '👏', '🎉', '✅', '🔥', '💯', '😍', '🤔', '😢', '😅', '🙌', '💪'];

export const MessageComposer: React.FC<MessageComposerProps> = ({ onSend, conversationId }) => {
    const [text, setText] = useState('');
    const [sending, setSending] = useState(false);
    const [showCannedReplies, setShowCannedReplies] = useState(false);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [cannedReplies, setCannedReplies] = useState<CannedReply[]>([]);
    const [uploadingFiles, setUploadingFiles] = useState<File[]>([]);
    const [uploadedAttachments, setUploadedAttachments] = useState<Attachment[]>([]);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const emojiPickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const draft = localStorage.getItem(`draft_${conversationId}`);
        if (draft) setText(draft);

        loadCannedReplies();

        const handleClickOutside = (event: MouseEvent) => {
            if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
                setShowEmojiPicker(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            if (text) {
                localStorage.setItem(`draft_${conversationId}`, text);
            } else {
                localStorage.removeItem(`draft_${conversationId}`);
            }
        };
    }, [conversationId]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (text) {
                localStorage.setItem(`draft_${conversationId}`, text);
            } else {
                localStorage.removeItem(`draft_${conversationId}`);
            }
        }, 1000);
        return () => clearTimeout(timer);
    }, [text, conversationId]);

    const loadCannedReplies = async () => {
        try {
            const replies = await mockApi.getCannedReplies('store1');
            setCannedReplies(replies);
        } catch (error) {
            console.error('Failed to load canned replies:', error);
        }
    };

    const handleSend = async () => {
        if ((!text.trim() && uploadedAttachments.length === 0) || sending) return;

        setSending(true);
        try {
            await onSend(text.trim(), uploadedAttachments.length > 0 ? uploadedAttachments : undefined);
            setText('');
            setUploadedAttachments([]);
            setUploadingFiles([]);
            localStorage.removeItem(`draft_${conversationId}`);
            textareaRef.current?.focus();
        } catch (error) {
            console.error('Failed to send:', error);
        } finally {
            setSending(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleSend();
        } else if (e.key === 'Escape') {
            setShowEmojiPicker(false);
            setShowCannedReplies(false);
        }
    };

    const insertCannedReply = (content: string) => {
        setText(content);
        setShowCannedReplies(false);
        textareaRef.current?.focus();
    };

    const insertEmoji = (emoji: string) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newText = text.substring(0, start) + emoji + text.substring(end);
        setText(newText);

        setTimeout(() => {
            textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
            textarea.focus();
        }, 0);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);

        const validFiles = files.filter(file => {
            if (file.size > 10 * 1024 * 1024) {
                alert(`${file.name} is too large. Maximum file size is 10MB.`);
                return false;
            }
            return true;
        });

        if (uploadingFiles.length + uploadedAttachments.length + validFiles.length > 5) {
            alert('Maximum 5 attachments allowed per message.');
            return;
        }

        setUploadingFiles(prev => [...prev, ...validFiles]);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleAttachmentComplete = (file: File, attachment: Attachment) => {
        setUploadedAttachments(prev => [...prev, attachment]);
        setUploadingFiles(prev => prev.filter(f => f !== file));
    };

    const handleRemoveUploading = (file: File) => {
        setUploadingFiles(prev => prev.filter(f => f !== file));
    };

    const handleRemoveAttachment = (attachmentId: string) => {
        setUploadedAttachments(prev => prev.filter(a => a.id !== attachmentId));
    };

    return (
        <div className="border-t border-slate-200 bg-white p-4">
            {showCannedReplies && cannedReplies.length > 0 && (
                <div className="mb-3 p-3 bg-slate-50 rounded-lg border border-slate-200 max-h-48 overflow-y-auto">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-slate-700">Quick Replies</h4>
                        <button onClick={() => setShowCannedReplies(false)} className="text-xs text-slate-500 hover:text-slate-700">
                            Close
                        </button>
                    </div>
                    <div className="space-y-2">
                        {cannedReplies.map(reply => (
                            <button
                                key={reply.id}
                                onClick={() => insertCannedReply(reply.content)}
                                className="w-full text-left p-2 hover:bg-white rounded border border-transparent hover:border-slate-200 transition-colors"
                            >
                                <div className="font-medium text-sm text-slate-900">{reply.title}</div>
                                <div className="text-xs text-slate-500 truncate">{reply.content}</div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {(uploadingFiles.length > 0 || uploadedAttachments.length > 0) && (
                <div className="mb-3 space-y-2">
                    {uploadingFiles.map((file, index) => (
                        <AttachmentUpload
                            key={`uploading-${index}`}
                            file={file}
                            onComplete={(attachment) => handleAttachmentComplete(file, attachment)}
                            onRemove={() => handleRemoveUploading(file)}
                            onUpload={mockApi.uploadAttachment}
                        />
                    ))}
                    {uploadedAttachments.map((attachment) => (
                        <div key={attachment.id} className="relative p-3 bg-green-50 rounded-lg border border-green-200">
                            <div className="flex items-start gap-3">
                                {attachment.type.startsWith('image/') ? (
                                    <img src={attachment.url} alt={attachment.name} className="w-16 h-16 object-cover rounded" />
                                ) : (
                                    <div className="w-16 h-16 bg-slate-200 rounded flex items-center justify-center">📎</div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-900 truncate">{attachment.name}</p>
                                    <p className="text-xs text-green-600">✓ Ready to send</p>
                                </div>
                                <button onClick={() => handleRemoveAttachment(attachment.id)} className="p-1 hover:bg-green-100 rounded transition-colors" title="Remove">
                                    <X size={16} className="text-slate-600" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex items-end gap-2">
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setShowCannedReplies(!showCannedReplies)}
                        className={`p-2 rounded-lg transition-colors ${showCannedReplies ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
                        title="Quick replies"
                        aria-label="Quick replies"
                    >
                        <Zap size={20} />
                    </button>
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600"
                        title="Attach file (max 10MB, 5 files)"
                        aria-label="Attach file"
                    >
                        <Paperclip size={20} />
                    </button>
                    <input ref={fileInputRef} type="file" multiple accept="image/*,.pdf,.doc,.docx" onChange={handleFileSelect} className="hidden" />
                    <div className="relative" ref={emojiPickerRef}>
                        <button
                            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                            className={`p-2 rounded-lg transition-colors ${showEmojiPicker ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-100 text-slate-600'}`}
                            title="Emoji"
                            aria-label="Insert emoji"
                        >
                            <Smile size={20} />
                        </button>
                        {showEmojiPicker && (
                            <div className="absolute bottom-full left-0 mb-2 p-4 bg-white rounded-lg shadow-xl border border-slate-200 z-50 min-w-[280px]">
                                <div className="grid grid-cols-8 gap-2">
                                    {COMMON_EMOJIS.map((emoji, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                insertEmoji(emoji);
                                                setShowEmojiPicker(false);
                                            }}
                                            className="w-10 h-10 hover:bg-slate-100 rounded text-2xl flex items-center justify-center transition-colors"
                                            title={emoji}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex-1">
                    <textarea
                        ref={textareaRef}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message... (Ctrl+Enter to send, Esc to close menus)"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        rows={1}
                        style={{ minHeight: '44px', maxHeight: '120px', height: 'auto' }}
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement;
                            target.style.height = 'auto';
                            target.style.height = Math.min(target.scrollHeight, 120) + 'px';
                        }}
                        aria-label="Message input"
                    />
                </div>

                <Button
                    onClick={handleSend}
                    disabled={(!text.trim() && uploadedAttachments.length === 0) || sending}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 h-[44px]"
                    aria-label="Send message"
                >
                    {sending ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                        <Send size={20} />
                    )}
                </Button>
            </div>

            <div className="mt-2 text-xs text-slate-400">
                Ctrl+Enter to send • Esc to close • Draft auto-saved
            </div>
        </div>
    );
};
