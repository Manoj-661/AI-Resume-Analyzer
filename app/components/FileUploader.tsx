import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

interface FileUploaderProps {
  onFileSelect?: (file: File | null) => void;
}

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const [file, setFile] = useState<File | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const selected = acceptedFiles[0] || null;
      setFile(selected);
      onFileSelect?.(selected);
    },
    [onFileSelect]
  );

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFile(null);
    onFileSelect?.(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    accept: { "application/pdf": [".pdf"] },
  });

  return (
    <div className="w-full">
      <div {...getRootProps()} className="uplader-drag-area">
        <input {...getInputProps()} />

        {file ? (
          <div className="uploader-selected-file" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 text-left">
              <span className="eyebrow border border-line px-2 py-1">PDF</span>
              <div>
                <p className="text-sm font-medium text-ink-900 truncate max-w-[220px]">
                  {file.name}
                </p>
                <p className="eyebrow">{formatSize(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="font-mono text-xs uppercase tracking-widest text-ink-600 hover:text-ink-900 transition-colors"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="space-y-3 cursor-pointer">
            <div className="mx-auto w-12 h-12 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-ink-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 16V4m0 0L7 9m5-5l5 5M5 20h14"
                />
              </svg>
            </div>
            <p className="eyebrow">
              {isDragActive ? "Drop it here" : "Drag & drop your resume"}
            </p>
            <p className="text-xs text-ink-400">PDF only, up to 20MB — or click to browse</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
