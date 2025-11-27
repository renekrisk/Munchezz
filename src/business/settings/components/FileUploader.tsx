import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
    currentFile?: string; // URL or base64
    onRemove?: () => void;
    accept?: string;
    maxSize?: number; // in MB
    label?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
    onFileSelect,
    currentFile,
    onRemove,
    accept = 'image/*',
    maxSize = 5,
    label = 'Upload Image'
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFile(files[0]);
        }
    };

    const handleFile = (file: File) => {
        setError(null);

        // Validate file size
        if (file.size > maxSize * 1024 * 1024) {
            setError(`File size must be less than ${maxSize}MB`);
            return;
        }

        // Validate file type
        if (accept && !file.type.match(accept.replace('*', '.*'))) {
            setError('Invalid file type');
            return;
        }

        onFileSelect(file);
    };

    return (
        <div className="space-y-2">
            {currentFile ? (
                <div className="relative group">
                    <img
                        src={currentFile}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg border-2 border-slate-200"
                    />
                    {onRemove && (
                        <button
                            onClick={onRemove}
                            className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                            type="button"
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>
            ) : (
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragging
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                        }`}
                >
                    <div className="flex flex-col items-center gap-2">
                        <div className="p-3 bg-slate-100 rounded-full">
                            {accept.includes('image') ? <ImageIcon size={24} className="text-slate-600" /> : <Upload size={24} className="text-slate-600" />}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-900">{label}</p>
                            <p className="text-xs text-slate-500 mt-1">
                                Drag and drop or click to browse
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                Max size: {maxSize}MB
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <input
                ref={fileInputRef}
                type="file"
                accept={accept}
                onChange={handleFileInput}
                className="hidden"
            />

            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};
