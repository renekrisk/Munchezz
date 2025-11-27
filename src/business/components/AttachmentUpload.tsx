import React, { useState } from 'react';
import { X, FileText, Image as ImageIcon, AlertCircle, RefreshCw } from 'lucide-react';
import type { Attachment } from '../../lib/mockApi';

interface AttachmentUploadProps {
    file: File;
    onComplete: (attachment: Attachment) => void;
    onRemove: () => void;
    onUpload: (file: File, onProgress: (progress: number) => void) => Promise<Attachment>;
}

export const AttachmentUpload: React.FC<AttachmentUploadProps> = ({
    file,
    onComplete,
    onRemove,
    onUpload
}) => {
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [attachment, setAttachment] = useState<Attachment | null>(null);

    React.useEffect(() => {
        if (uploading && !attachment) {
            handleUpload();
        }
    }, []);

    const handleUpload = async () => {
        setUploading(true);
        setError(null);
        setProgress(0);

        try {
            const result = await onUpload(file, setProgress);
            setAttachment(result);
            setUploading(false);
            onComplete(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Upload failed');
            setUploading(false);
        }
    };

    const handleRetry = () => {
        handleUpload();
    };

    const isImage = file.type.startsWith('image/');
    const formatSize = (bytes: number) => {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    };

    return (
        <div className="relative p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-start gap-3">
                {/* Icon/Thumbnail */}
                <div className="flex-shrink-0">
                    {attachment && isImage ? (
                        <img
                            src={attachment.url}
                            alt={file.name}
                            className="w-16 h-16 object-cover rounded"
                        />
                    ) : (
                        <div className="w-16 h-16 bg-slate-200 rounded flex items-center justify-center">
                            {isImage ? <ImageIcon size={24} className="text-slate-400" /> : <FileText size={24} className="text-slate-400" />}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                            <p className="text-xs text-slate-500">{formatSize(file.size)}</p>
                        </div>
                        <button
                            onClick={onRemove}
                            className="p-1 hover:bg-slate-200 rounded transition-colors"
                            title="Remove"
                        >
                            <X size={16} className="text-slate-600" />
                        </button>
                    </div>

                    {/* Progress Bar */}
                    {uploading && !error && (
                        <div className="mt-2">
                            <div className="w-full bg-slate-200 rounded-full h-1.5">
                                <div
                                    className="bg-primary h-1.5 rounded-full transition-all duration-200"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Uploading... {progress}%</p>
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="mt-2 flex items-center gap-2">
                            <AlertCircle size={14} className="text-red-500" />
                            <p className="text-xs text-red-600 flex-1">{error}</p>
                            <button
                                onClick={handleRetry}
                                className="text-xs text-primary hover:underline flex items-center gap-1"
                            >
                                <RefreshCw size={12} />
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Success State */}
                    {attachment && !uploading && !error && (
                        <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                            ✓ Uploaded
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};
