'use client';

import React, { useState, useRef, useEffect } from 'react';
import { UploadCloud, Image as ImageIcon, CheckCircle2, AlertCircle, Loader2, Link as LinkIcon, X, RefreshCw } from 'lucide-react';

export default function ImageUploader({
  value = '',
  onChange,
  category = 'events',
  label = 'Image',
  helperText = 'Upload from device (saved to Cloudinary CDN) or enter image URL',
  className = ''
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' | 'url'
  const [isDragOver, setIsDragOver] = useState(false);
  const [tempPreview, setTempPreview] = useState(null);
  const fileInputRef = useRef(null);

  // Clean up any temporary object URL when component unmounts or preview changes
  useEffect(() => {
    return () => {
      if (tempPreview && tempPreview.startsWith('blob:')) {
        URL.revokeObjectURL(tempPreview);
      }
    };
  }, [tempPreview]);

  const handleFileUpload = async (file) => {
    if (!file) return;

    // Check if image file
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WEBP, SVG, GIF).');
      return;
    }

    // Size limit check: 15MB
    if (file.size > 15 * 1024 * 1024) {
      setError('File size exceeds 15MB limit.');
      return;
    }

    setError('');
    setUploading(true);

    // Instant local preview for 0ms perceptual lag
    const localBlob = URL.createObjectURL(file);
    setTempPreview(localBlob);
    const previousVal = value;
    if (onChange) {
      onChange(localBlob);
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', category);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to upload image');
      }

      // Propagate permanent Cloudinary CDN image URL to parent component
      setTempPreview(null);
      if (onChange) {
        onChange(data.url);
      }
    } catch (err) {
      console.error('Image upload failed:', err);
      setError(err.message || 'Image upload failed. Please try again.');
      setTempPreview(null);
      // Revert to previous value on failure
      if (onChange) {
        onChange(previousVal);
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const displayImage = tempPreview || value;

  return (
    <div className={`space-y-2 font-outfit ${className}`}>
      {/* Label and Tab Switcher */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#112250] flex items-center gap-1.5">
          <ImageIcon size={13} className="text-[#3C507D]" />
          {label}
        </label>

        <div className="flex items-center gap-1 bg-[#D9CBC2]/35 p-0.5 rounded-lg border border-[#D9CBC2] text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('upload')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1 ${activeTab === 'upload'
                ? 'bg-[#112250] text-[#F5F0E9] shadow-xs font-semibold'
                : 'text-[#3C507D] hover:text-[#112250]'
              }`}
          >
            <UploadCloud size={12} />
            Cloud Upload
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('url')}
            className={`px-2.5 py-1 rounded-md transition-all font-medium flex items-center gap-1 ${activeTab === 'url'
                ? 'bg-[#112250] text-[#F5F0E9] shadow-xs font-semibold'
                : 'text-[#3C507D] hover:text-[#112250]'
              }`}
          >
            <LinkIcon size={12} />
            URL / Path
          </button>
        </div>
      </div>

      {/* Upload Zone or URL Input */}
      {activeTab === 'upload' ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !uploading && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-4 transition-all cursor-pointer text-center group ${isDragOver
              ? 'border-[#112250] bg-[#E0C58F]/25'
              : 'border-[#D9CBC2] hover:border-[#3C507D] bg-[#F5F0E9] hover:bg-[#D9CBC2]/25'
            } ${uploading ? 'pointer-events-none opacity-80' : ''}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp, image/gif, image/svg+xml"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileUpload(e.target.files[0]);
              }
            }}
          />

          <div className="flex flex-col items-center justify-center py-2">
            {uploading ? (
              <div className="flex flex-col items-center space-y-2">
                <Loader2 className="animate-spin text-[#112250]" size={28} />
                <p className="text-xs font-medium text-[#112250]">Uploading to Cloudinary CDN...</p>
              </div>
            ) : (
              <>
                <div className="w-10 h-10 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F] flex items-center justify-center mb-2 group-hover:scale-105 transition-transform shadow-xs">
                  <UploadCloud size={20} />
                </div>
                <p className="text-xs font-medium text-[#112250]">
                  <span className="text-[#3C507D] font-semibold underline decoration-[#3C507D]/40 underline-offset-2">Click to browse</span> or drag and drop
                </p>
                <p className="text-[11px] text-[#3C507D] mt-1">
                  Saved securely to{' '}
                  <span className="font-mono text-[#112250] font-medium">
                    Cloudinary CDN (
                    {category === 'resources' || category === 'resource'
                      ? 'resources'
                      : category === 'initiative' || category === 'initiatives'
                        ? 'initiative'
                        : category === 'news'
                          ? 'news'
                          : category === 'events' || category === 'event'
                            ? 'events'
                            : category === 'events/users' || category === 'event/users' || category === 'speakers' || category === 'users'
                              ? 'events/users'
                              : `universe/${category}`}
                    )
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="relative">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange && onChange(e.target.value)}
            placeholder={`/admin/${category}/image.png or https://...`}
            className="w-full pl-9 pr-8 py-2 text-xs bg-[#F5F0E9] border border-[#D9CBC2] rounded-lg text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/15"
          />
          <LinkIcon size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#3C507D]" />
          {value && (
            <button
              type="button"
              onClick={() => onChange && onChange('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250]"
            >
              <X size={13} />
            </button>
          )}
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div className="p-2 rounded-lg bg-[#112250] border border-[#E0C58F] text-[#F5F0E9] text-xs flex items-center gap-1.5 animate-fadeIn">
          <AlertCircle size={13} className="shrink-0 text-[#E0C58F]" />
          <span>{error}</span>
        </div>
      )}

      {/* Preview Box if displayImage is present */}
      {displayImage && (
        <div className="p-2 rounded-lg bg-[#F5F0E9] border border-[#D9CBC2] shadow-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-12 h-12 rounded-lg border border-[#D9CBC2] overflow-hidden bg-[#D9CBC2]/30 shrink-0 relative">
              <img
                src={displayImage}
                alt="Uploaded preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/events/e1.png';
                }}
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[11px] font-semibold text-[#112250]">
                {uploading ? (
                  <>
                    <Loader2 size={12} className="animate-spin text-[#3C507D]" />
                    <span className="text-[#3C507D]">Uploading to Cloudinary CDN...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={12} className="text-[#3C507D]" />
                    <span>Image Active</span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-[#3C507D] font-mono truncate max-w-[220px] sm:max-w-[320px]" title={displayImage}>
                {displayImage}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="px-2 py-1 text-[11px] font-medium text-[#112250] hover:text-[#F5F0E9] bg-[#D9CBC2]/40 hover:bg-[#3C507D] rounded-md transition-colors flex items-center gap-1 disabled:opacity-50"
              title="Replace Image"
            >
              <RefreshCw size={10} className={uploading ? 'animate-spin' : ''} />
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange && onChange('')}
              className="p-1 text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] rounded-md transition-colors"
              title="Remove Image"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {helperText && !error && (
        <p className="text-[11px] text-[#3C507D]/80">
          {helperText}
        </p>
      )}
    </div>
  );
}
