import React, { useState, useRef } from 'react';
import { Download, Upload, Trash2, Monitor } from 'lucide-react';
import { toPng } from 'html-to-image';

const MockupTool = () => {
    const [formData, setFormData] = useState({
        screenshot: null,
        backgroundColor: '#6366f1', // Indigo default
        padding: 60,
        shadow: 40,
        cornerRadius: 12,
        showWindowFrame: true,
    });

    const previewRef = useRef(null);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleScreenshotChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData((prev) => ({ ...prev, screenshot: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveScreenshot = () => {
        setFormData((prev) => ({ ...prev, screenshot: null }));
    };

    const handleDownload = async () => {
        if (previewRef.current) {
            try {
                const dataUrl = await toPng(previewRef.current, {
                    quality: 1.0,
                    pixelRatio: 2,
                });

                // Convert data URL to blob for proper filename
                const response = await fetch(dataUrl);
                const blob = await response.blob();
                const url = URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.download = 'screenshot-mockup.png';
                link.href = url;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Clean up the blob URL
                URL.revokeObjectURL(url);
            } catch (error) {
                console.error('Failed to download mockup:', error);
                alert('Failed to download mockup. Please try again.');
            }
        }
    };

    const gradientPresets = [
        { name: 'Indigo', value: '#6366f1' },
        { name: 'Purple', value: '#a855f7' },
        { name: 'Pink', value: '#ec4899' },
        { name: 'Blue', value: '#3b82f6' },
        { name: 'Teal', value: '#14b8a6' },
        { name: 'Green', value: '#10b981' },
        { name: 'Orange', value: '#f97316' },
        { name: 'Red', value: '#ef4444' },
        { name: 'Slate', value: '#64748b' },
        { name: 'Dark', value: '#1e293b' },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8 font-sans text-slate-800 flex flex-col animate-fade-in">
            <header className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4 max-w-7xl mx-auto w-full animate-slide-in-left">
                <div className="flex items-center gap-3">
                    <svg
                        width="48"
                        height="48"
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="drop-shadow-lg"
                    >
                        <rect width="48" height="48" rx="12" fill="url(#gradientMockup)" />
                        <rect x="10" y="14" width="28" height="20" rx="2" fill="white" fillOpacity="0.3" />
                        <rect x="14" y="18" width="20" height="12" rx="1" fill="white" />
                        <circle cx="16" cy="16" r="1" fill="white" fillOpacity="0.6" />
                        <circle cx="19" cy="16" r="1" fill="white" fillOpacity="0.6" />
                        <circle cx="22" cy="16" r="1" fill="white" fillOpacity="0.6" />
                        <defs>
                            <linearGradient id="gradientMockup" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#f97316" />
                                <stop offset="1" stopColor="#ea580c" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-900 to-orange-700 bg-clip-text text-transparent">
                        Screenshot Mockup Studio
                    </h1>
                </div>
                <button
                    onClick={handleDownload}
                    disabled={!formData.screenshot}
                    className={`px-5 py-2.5 rounded-lg shadow-md font-medium transition-all-smooth btn-hover-lift flex items-center gap-2 ${formData.screenshot
                        ? 'bg-gradient-to-r from-orange-600 to-orange-700 text-white hover:shadow-xl'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        }`}
                >
                    <Download size={20} />
                    Download PNG
                </button>
            </header>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 flex-grow w-full">
                {/* Editor Section */}
                <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 h-fit animate-slide-in-left border border-slate-100">
                    <h2 className="text-xl font-semibold mb-6 text-slate-700 border-b border-slate-200 pb-3">
                        Editor
                    </h2>

                    <div className="space-y-6">
                        {/* Screenshot Upload */}
                        <div className="space-y-2 animate-scale-in">
                            <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wider">
                                Screenshot
                            </label>

                            {formData.screenshot ? (
                                <div className="relative group">
                                    <div className="bg-gradient-to-br from-slate-50 to-slate-100 border-2 border-slate-200 rounded-xl p-4 flex items-center justify-center">
                                        <img
                                            src={formData.screenshot}
                                            alt="Screenshot Preview"
                                            className="max-h-32 max-w-full object-contain rounded"
                                        />
                                    </div>
                                    <button
                                        onClick={handleRemoveScreenshot}
                                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg hover:bg-red-600 transition-all-smooth opacity-0 group-hover:opacity-100 hover:scale-110 flex items-center gap-1.5"
                                        title="Remove Screenshot"
                                    >
                                        <Trash2 size={16} />
                                        <span className="text-xs font-semibold pr-1">Remove</span>
                                    </button>
                                </div>
                            ) : (
                                <label className="block">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleScreenshotChange}
                                        className="block w-full text-sm text-slate-500
                                            file:mr-4 file:py-2.5 file:px-5
                                            file:rounded-full file:border-0
                                            file:text-sm file:font-semibold
                                            file:bg-gradient-to-r file:from-orange-50 file:to-orange-100
                                            file:text-orange-700
                                            hover:file:from-orange-100 hover:file:to-orange-200
                                            cursor-pointer transition-all-smooth"
                                    />
                                </label>
                            )}
                        </div>

                        {/* Background Color */}
                        <section className="space-y-4 animate-scale-in">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1 h-4 bg-gradient-to-b from-orange-500 to-orange-600 rounded-full"></span>
                                Background
                            </h3>

                            {/* Color Picker */}
                            <div className="space-y-2">
                                <label className="block text-sm text-slate-700 font-medium">Custom Color</label>
                                <div className="flex gap-2 items-center">
                                    <input
                                        type="color"
                                        name="backgroundColor"
                                        value={formData.backgroundColor}
                                        onChange={handleInputChange}
                                        className="w-12 h-12 rounded-lg cursor-pointer border-2 border-slate-300"
                                    />
                                    <input
                                        type="text"
                                        value={formData.backgroundColor}
                                        onChange={(e) => setFormData((prev) => ({ ...prev, backgroundColor: e.target.value }))}
                                        className="flex-1 p-2 border border-slate-300 rounded-lg text-sm font-mono"
                                    />
                                </div>
                            </div>

                            {/* Gradient Presets */}
                            <div className="space-y-2">
                                <label className="block text-sm text-slate-700 font-medium">Quick Presets</label>
                                <div className="grid grid-cols-5 gap-2">
                                    {gradientPresets.map((preset) => (
                                        <button
                                            key={preset.name}
                                            onClick={() => setFormData((prev) => ({ ...prev, backgroundColor: preset.value }))}
                                            className={`h-10 rounded-lg border-2 transition-all ${formData.backgroundColor === preset.value
                                                ? 'border-orange-500 scale-110'
                                                : 'border-slate-300 hover:border-slate-400'
                                                }`}
                                            style={{ backgroundColor: preset.value }}
                                            title={preset.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* Padding Slider */}
                        <div className="space-y-2 animate-scale-in">
                            <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wider">
                                Padding: {formData.padding}px
                            </label>
                            <input
                                type="range"
                                name="padding"
                                min="0"
                                max="120"
                                step="10"
                                value={formData.padding}
                                onChange={handleInputChange}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                            />
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>0px</span>
                                <span>120px</span>
                            </div>
                        </div>

                        {/* Shadow Slider */}
                        <div className="space-y-2 animate-scale-in">
                            <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wider">
                                Shadow: {formData.shadow}
                            </label>
                            <input
                                type="range"
                                name="shadow"
                                min="0"
                                max="100"
                                step="5"
                                value={formData.shadow}
                                onChange={handleInputChange}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                            />
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>None</span>
                                <span>Max</span>
                            </div>
                        </div>

                        {/* Corner Radius Slider */}
                        <div className="space-y-2 animate-scale-in">
                            <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wider">
                                Corner Radius: {formData.cornerRadius}px
                            </label>
                            <input
                                type="range"
                                name="cornerRadius"
                                min="0"
                                max="32"
                                step="2"
                                value={formData.cornerRadius}
                                onChange={handleInputChange}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                            />
                            <div className="flex justify-between text-xs text-slate-500">
                                <span>Sharp</span>
                                <span>Rounded</span>
                            </div>
                        </div>

                        {/* Window Frame Toggle */}
                        <div className="space-y-2 animate-scale-in">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    name="showWindowFrame"
                                    checked={formData.showWindowFrame}
                                    onChange={handleInputChange}
                                    className="w-5 h-5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                                />
                                <div className="flex items-center gap-2">
                                    <Monitor size={18} className="text-slate-600" />
                                    <span className="text-sm font-semibold text-slate-600 uppercase tracking-wider group-hover:text-orange-600 transition-colors">
                                        Show Window Frame
                                    </span>
                                </div>
                            </label>
                            <p className="text-xs text-slate-500 ml-8">Add Mac-style browser window header</p>
                        </div>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="lg:sticky lg:top-8 h-fit animate-slide-in-right">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                        <div className="bg-gradient-to-r from-orange-50 to-orange-100 px-4 py-3 border-b border-slate-200">
                            <h2 className="text-sm font-semibold text-orange-600 uppercase tracking-wider">
                                Live Preview
                            </h2>
                        </div>
                        <div className="p-8 flex items-center justify-center min-h-[500px]">
                            {formData.screenshot ? (
                                <div
                                    ref={previewRef}
                                    className="inline-block"
                                    style={{
                                        backgroundColor: formData.backgroundColor,
                                        padding: `${formData.padding}px`,
                                        borderRadius: '16px',
                                    }}
                                >
                                    <div
                                        className="bg-white overflow-hidden"
                                        style={{
                                            borderRadius: `${formData.cornerRadius}px`,
                                            boxShadow: `0 ${formData.shadow / 2}px ${formData.shadow}px rgba(0, 0, 0, ${formData.shadow / 200
                                                })`,
                                        }}
                                    >
                                        {/* Window Frame */}
                                        {formData.showWindowFrame && (
                                            <div className="bg-slate-100 border-b border-slate-200 px-4 py-3 flex items-center gap-2">
                                                <div className="flex gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Screenshot */}
                                        <img
                                            src={formData.screenshot}
                                            alt="Screenshot Mockup"
                                            className="max-w-full h-auto block"
                                            style={{
                                                borderRadius: formData.showWindowFrame
                                                    ? `0 0 ${formData.cornerRadius}px ${formData.cornerRadius}px`
                                                    : `${formData.cornerRadius}px`,
                                            }}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center text-slate-400">
                                    <Upload size={64} className="mx-auto mb-4 opacity-50" />
                                    <p className="text-lg font-medium">Upload a screenshot to get started</p>
                                    <p className="text-sm mt-2">Your mockup will appear here</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <footer className="mt-12 text-center pb-4 animate-fade-in">
                <div className="bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 rounded-2xl p-6 max-w-2xl mx-auto shadow-lg border border-slate-200">
                    <p className="text-slate-700 text-base font-medium flex items-center justify-center gap-2 flex-wrap">
                        <span className="text-2xl">✨</span>
                        <span>Crafted with</span>
                        <span className="text-2xl animate-pulse">💙</span>
                        <span>by</span>
                        <strong className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Daily Tools</strong>
                        <span className="text-xl">🛠️</span>
                        <span>&</span>
                        <strong className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Aravindan</strong>
                        <span className="text-2xl">🚀</span>
                    </p>
                    <p className="text-slate-500 text-sm mt-2 flex items-center justify-center gap-1">
                        <span className="text-lg">🖼️</span>
                        <span>Create stunning screenshot mockups instantly</span>
                        <span className="text-lg">✨</span>
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default MockupTool;
