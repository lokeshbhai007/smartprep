import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uploadResumeThunk } from "../../redux/resume/resumeThunk";
import { Upload, FileText, X } from "lucide-react";

export default function ResumeUpload({ onSuccess }) {
  const dispatch = useDispatch();
  const { uploading, uploadProgress, error } = useSelector((s) => s.resume);
  const [file, setFile] = useState(null);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f?.type === "application/pdf") setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    const fd = new FormData();
    fd.append("resumeFile", file);
    const result = await dispatch(uploadResumeThunk(fd));
    if (result.meta.requestStatus === "fulfilled") onSuccess?.(result.payload);
  };

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-white/10 hover:border-violet-500/50 rounded-xl p-10 text-center cursor-pointer transition-colors group"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <Upload className="mx-auto mb-3 text-zinc-500 group-hover:text-violet-400 transition-colors" size={32} />
        <p className="text-white font-medium">Drop your resume here or click to browse</p>
        <p className="text-sm text-zinc-500 mt-1">PDF only · Max 5MB</p>
      </div>

      {file && (
        <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 border border-white/10">
          <div className="flex items-center gap-3">
            <FileText size={18} className="text-violet-400" />
            <div>
              <p className="text-sm text-white">{file.name}</p>
              <p className="text-xs text-zinc-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button onClick={() => setFile(null)} className="text-zinc-500 hover:text-white">
            <X size={16} />
          </button>
        </div>
      )}

      {uploading && (
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-zinc-400">
            <span>Uploading…</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        onClick={handleUpload}
        disabled={!file || uploading}
        className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
      >
        {uploading ? "Uploading…" : "Upload Resume"}
      </button>
    </div>
  );
}