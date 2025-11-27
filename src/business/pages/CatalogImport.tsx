import React, { useState, useRef } from 'react';
import { Upload, FileSpreadsheet, AlertTriangle, CheckCircle, Download } from 'lucide-react';
import Papa from 'papaparse';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '../../shared/Button';
import { ImportPreviewTable, type ImportRow } from '../components/ImportPreviewTable';
import { mockApi } from '../../lib/mockApi';

export const CatalogImport: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [parsedData, setParsedData] = useState<ImportRow[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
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
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && (droppedFile.name.endsWith('.csv') || droppedFile.name.endsWith('.xlsx'))) {
            setFile(droppedFile);
            parseFile(droppedFile);
        } else {
            alert('Please upload a valid CSV or Excel file.');
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            parseFile(selectedFile);
        }
    };

    const parseFile = (file: File) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const rows: ImportRow[] = results.data.map((row: any) => validateRow({
                    id: uuidv4(),
                    name: row['Product Name'] || row['name'] || '',
                    price: row['Price'] || row['price'] || '',
                    sku: row['SKU'] || row['sku'] || '',
                    category: row['Category'] || row['category'] || '',
                    stock: row['Stock'] || row['stock'] || '0',
                    image: row['Image URL'] || row['image'] || '',
                    errors: []
                }));
                setParsedData(rows);
                setImportStatus('idle');
            },
            error: (error) => {
                console.error('Parse error:', error);
                alert('Failed to parse file.');
            }
        });
    };

    const validateRow = (row: ImportRow): ImportRow => {
        const errors: string[] = [];
        if (!row.name || row.name.length < 2) errors.push('Name required');
        if (!row.price || isNaN(parseFloat(row.price)) || parseFloat(row.price) <= 0) errors.push('Invalid price');
        if (!row.category) errors.push('Category required');

        return { ...row, errors };
    };

    const handleUpdateRow = (id: string, field: keyof ImportRow, value: string) => {
        setParsedData(prev => prev.map(row => {
            if (row.id === id) {
                const updatedRow = { ...row, [field]: value };
                return validateRow(updatedRow);
            }
            return row;
        }));
    };

    const handleRemoveRow = (id: string) => {
        setParsedData(prev => prev.filter(row => row.id !== id));
    };

    const handleImport = async () => {
        const validRows = parsedData.filter(row => row.errors.length === 0);
        if (validRows.length === 0) {
            alert('No valid rows to import.');
            return;
        }

        setIsProcessing(true);
        try {
            // Convert ImportRow to Product format expected by API
            const productsToImport = validRows.map(row => ({
                name: row.name,
                price: parseFloat(row.price),
                category: row.category,
                stock: parseInt(row.stock) || 0,
                image: row.image,
                sku: row.sku
            }));

            await mockApi.bulkImportProducts(productsToImport, 'store1');
            setImportStatus('success');
            setParsedData([]);
            setFile(null);
            setTimeout(() => setImportStatus('idle'), 3000);
        } catch (error) {
            console.error('Import failed:', error);
            setImportStatus('error');
        } finally {
            setIsProcessing(false);
        }
    };

    const validCount = parsedData.filter(r => r.errors.length === 0).length;
    const errorCount = parsedData.filter(r => r.errors.length > 0).length;

    return (
        <div className="space-y-6 max-w-6xl mx-auto pb-12">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-light text-slate-900">Catalog Import</h1>
                    <p className="text-slate-500 text-sm mt-1">Bulk upload products using CSV or Excel.</p>
                </div>
                <Button variant="outline" className="gap-2 text-slate-600">
                    <Download size={16} />
                    Download Template
                </Button>
            </div>

            {/* Upload Area */}
            {!file && (
                <div
                    className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${isDragging ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                        }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <Upload size={32} />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Drag & Drop your file here</h3>
                    <p className="text-slate-500 text-sm mb-6">Supported formats: .csv, .xlsx</p>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".csv,.xlsx"
                        onChange={handleFileSelect}
                    />
                    <Button onClick={() => fileInputRef.current?.click()}>
                        Browse Files
                    </Button>
                </div>
            )}

            {/* Preview Section */}
            {file && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                                <FileSpreadsheet size={24} />
                            </div>
                            <div>
                                <h3 className="font-medium text-slate-900">{file.name}</h3>
                                <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB • {parsedData.length} rows found</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="ghost" onClick={() => { setFile(null); setParsedData([]); }}>
                                Cancel
                            </Button>
                            <Button onClick={handleImport} isLoading={isProcessing} disabled={validCount === 0}>
                                Import {validCount} Products
                            </Button>
                        </div>
                    </div>

                    {/* Validation Summary */}
                    {errorCount > 0 && (
                        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex items-start gap-3 text-orange-800">
                            <AlertTriangle size={20} className="mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="font-medium">Found {errorCount} rows with errors</p>
                                <p className="text-sm opacity-90">Please correct the highlighted fields below before importing.</p>
                            </div>
                        </div>
                    )}

                    {importStatus === 'success' && (
                        <div className="bg-green-50 border border-green-100 rounded-xl p-4 flex items-center gap-3 text-green-800">
                            <CheckCircle size={20} />
                            <p className="font-medium">Successfully imported products!</p>
                        </div>
                    )}

                    <ImportPreviewTable
                        data={parsedData}
                        onUpdateRow={handleUpdateRow}
                        onRemoveRow={handleRemoveRow}
                    />
                </div>
            )}
        </div>
    );
};
