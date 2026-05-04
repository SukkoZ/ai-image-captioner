
import { useState, useRef, useCallback } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@400;500&family=Geist:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0e0e0f;
    color: #e8e6e0;
    font-family: 'Geist', sans-serif;
    min-height: 100vh;
  }

  .app {
    max-width: 860px;
    margin: 0 auto;
    padding: 3rem 1.5rem 5rem;
  }

  .header {
    margin-bottom: 3.5rem;
  }

  .header-eyebrow {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.14em;
    color: #6b7280;
    text-transform: uppercase;
    margin-bottom: 0.75rem;
  }

  .header h1 {
    font-family: 'Instrument Serif', serif;
    font-size: clamp(2rem, 5vw, 3.25rem);
    font-weight: 400;
    line-height: 1.1;
    color: #f0ede6;
    letter-spacing: -0.02em;
  }

  .header h1 em {
    font-style: italic;
    color: #c9a96e;
  }

  .header p {
    margin-top: 1rem;
    font-size: 15px;
    color: #6b7280;
    font-weight: 300;
    line-height: 1.6;
    max-width: 480px;
  }

  /* Drop zone */
  .drop-zone {
    border: 1px dashed #2e2e32;
    border-radius: 16px;
    padding: 3rem 2rem;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    background: #141416;
    position: relative;
    overflow: hidden;
  }

  .drop-zone:hover, .drop-zone.drag-over {
    border-color: #c9a96e;
    background: #18180f;
  }

  .drop-zone input[type="file"] {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .drop-icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 1rem;
    border-radius: 12px;
    background: #1e1e22;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
  }

  .drop-zone h3 {
    font-size: 15px;
    font-weight: 500;
    color: #d4d0c8;
    margin-bottom: 0.35rem;
  }

  .drop-zone p {
    font-size: 13px;
    color: #4b5563;
  }

  .or-divider {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.5rem 0;
    color: #374151;
    font-size: 12px;
    font-family: 'DM Mono', monospace;
  }
  .or-divider::before, .or-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #1f1f23;
  }

  .url-row {
    display: flex;
    gap: 10px;
  }

  .url-input {
    flex: 1;
    background: #141416;
    border: 1px solid #232327;
    border-radius: 10px;
    padding: 0 14px;
    height: 44px;
    font-size: 13px;
    font-family: 'DM Mono', monospace;
    color: #d4d0c8;
    outline: none;
    transition: border-color 0.2s;
  }

  .url-input:focus { border-color: #c9a96e; }
  .url-input::placeholder { color: #3b3b42; }

  .btn {
    height: 44px;
    padding: 0 20px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: opacity 0.15s, transform 0.1s;
    font-family: 'Geist', sans-serif;
  }

  .btn:active { transform: scale(0.98); }
  .btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  .btn-primary {
    background: #c9a96e;
    color: #0e0e0f;
  }

  .btn-primary:hover:not(:disabled) { opacity: 0.88; }

  .btn-ghost {
    background: #1e1e22;
    color: #9ca3af;
    border: 1px solid #232327;
  }

  .btn-ghost:hover:not(:disabled) { background: #25252a; color: #d4d0c8; }

  /* Image preview */
  .preview-section {
    margin-top: 2rem;
    animation: fadeUp 0.35s ease;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .preview-wrap {
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #1f1f23;
    background: #141416;
    position: relative;
  }

  .preview-img {
    width: 100%;
    max-height: 420px;
    object-fit: contain;
    display: block;
    background: #0e0e0f;
  }

  .preview-meta {
    padding: 0.85rem 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #1a1a1e;
  }

  .preview-name {
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    color: #4b5563;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 320px;
  }

  /* Mode selector */
  .modes-label {
    font-size: 12px;
    font-family: 'DM Mono', monospace;
    color: #4b5563;
    margin: 1.75rem 0 0.65rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .modes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 8px;
    margin-bottom: 1.5rem;
  }

  .mode-btn {
    padding: 10px 14px;
    border-radius: 10px;
    border: 1px solid #232327;
    background: #141416;
    color: #6b7280;
    font-size: 13px;
    font-family: 'Geist', sans-serif;
    cursor: pointer;
    text-align: left;
    transition: all 0.15s;
  }

  .mode-btn:hover { border-color: #3b3b42; color: #d4d0c8; }

  .mode-btn.active {
    border-color: #c9a96e;
    background: #1a1608;
    color: #c9a96e;
  }

  .mode-icon { font-size: 14px; margin-bottom: 4px; display: block; }
  .mode-name { font-weight: 500; font-size: 12px; display: block; }
  .mode-desc { font-size: 11px; opacity: 0.6; display: block; margin-top: 2px; }

  /* Result */
  .result-section {
    margin-top: 2rem;
    animation: fadeUp 0.4s ease;
  }

  .result-card {
    border: 1px solid #1f1f23;
    border-radius: 16px;
    overflow: hidden;
    background: #141416;
  }

  .result-header {
    padding: 0.85rem 1.25rem;
    border-bottom: 1px solid #1a1a1e;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .result-tag {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: #c9a96e;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .result-body {
    padding: 1.5rem 1.25rem;
  }

  .result-text {
    font-family: 'Instrument Serif', serif;
    font-size: 1.2rem;
    line-height: 1.7;
    color: #e8e6e0;
    white-space: pre-wrap;
  }

  .loading-bar {
    height: 2px;
    background: linear-gradient(90deg, transparent, #c9a96e, transparent);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .loading-text {
    padding: 2.5rem 1.25rem;
    color: #4b5563;
    font-size: 13px;
    font-family: 'DM Mono', monospace;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .dot-anim span {
    animation: blink 1.2s infinite;
    opacity: 0;
  }
  .dot-anim span:nth-child(2) { animation-delay: 0.2s; }
  .dot-anim span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes blink {
    0%, 80%, 100% { opacity: 0; }
    40% { opacity: 1; }
  }

  .error-box {
    padding: 1rem 1.25rem;
    background: #180e0e;
    border: 1px solid #3b1f1f;
    border-radius: 12px;
    color: #e57373;
    font-size: 13px;
    margin-top: 1rem;
    font-family: 'DM Mono', monospace;
  }

  .copy-btn {
    background: #1e1e22;
    border: 1px solid #2e2e32;
    color: #6b7280;
    border-radius: 7px;
    padding: 5px 12px;
    font-size: 12px;
    font-family: 'DM Mono', monospace;
    cursor: pointer;
    transition: all 0.15s;
  }
  .copy-btn:hover { color: #d4d0c8; border-color: #4b5563; }
  .copy-btn.copied { color: #c9a96e; border-color: #c9a96e; }

  .reset-row {
    margin-top: 1.5rem;
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .hint {
    margin-top: 1rem;
    font-size: 12px;
    color: #374151;
    font-family: 'DM Mono', monospace;
    line-height: 1.6;
  }
`;

const CAPTION_MODES = [
  { id: "caption", icon: "✦", name: "Caption", desc: "Short & punchy", prompt: "Write a single compelling image caption in 1-2 sentences. Be descriptive but concise." },
  { id: "alt", icon: "◈", name: "Alt text", desc: "Accessibility", prompt: "Write a detailed, accurate alt text description for this image for screen readers. Include all important visual details." },
  { id: "story", icon: "⟡", name: "Story", desc: "Narrative mode", prompt: "Write a short evocative paragraph (3-5 sentences) that tells a story inspired by this image. Be creative and vivid." },
  { id: "social", icon: "◎", name: "Social post", desc: "With hashtags", prompt: "Write an engaging social media post for this image, including 5-7 relevant hashtags. Keep it natural and engaging." },
  { id: "technical", icon: "⊞", name: "Technical", desc: "Object analysis", prompt: "Analyze this image technically: list the main subjects, setting, colors, composition, and any notable visual elements." },
  { id: "poetic", icon: "◐", name: "Poetic", desc: "Creative writing", prompt: "Write a short poem (4-6 lines) inspired by this image. Let the mood and imagery guide you." },
];

export default function App() {
  const [image, setImage] = useState(null); // { src, name, base64, mediaType }
  const [urlInput, setUrlInput] = useState("");
  const [mode, setMode] = useState("caption");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileRef = useRef();

  const loadFileAsBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target.result.split(",")[1];
        resolve({ base64, mediaType: file.type });
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleFile = useCallback(async (file) => {
    if (!file || !file.type.startsWith("image/")) {
      setError("Please upload a valid image file (JPEG, PNG, GIF, WebP).");
      return;
    }
    setError("");
    setResult("");
    const { base64, mediaType } = await loadFileAsBase64(file);
    const src = URL.createObjectURL(file);
    setImage({ src, name: file.name, base64, mediaType, type: "base64" });
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleUrlLoad = async () => {
    const url = urlInput.trim();
    if (!url) return;
    setError("");
    setResult("");
    setImage({ src: url, name: url, type: "url" });
  };

  const handleGenerate = async () => {
    if (!image) return;
    setLoading(true);
    setError("");
    setResult("");

    const selectedMode = CAPTION_MODES.find((m) => m.id === mode);

    try {
      let imageContent;
      if (image.type === "base64") {
        imageContent = {
          type: "image",
          source: { type: "base64", media_type: image.mediaType, data: image.base64 },
        };
      } else {
        imageContent = {
          type: "image",
          source: { type: "url", url: image.src },
        };
      }

      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: [
                imageContent,
                { type: "text", text: selectedMode.prompt },
              ],
            },
          ],
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error.message || "API error occurred.");
      } else {
        const text = data.content?.map((b) => b.text || "").join("") || "";
        setResult(text);
      }
    } catch (err) {
      setError("Failed to connect to the API. Check your network or API key.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setImage(null);
    setResult("");
    setError("");
    setUrlInput("");
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <div className="header">
          <p className="header-eyebrow">Vision · Claude API</p>
          <h1>See what your<br /><em>images say</em></h1>
          <p>Upload any image and generate captions, alt text, stories, or social posts — powered by Claude's vision model.</p>
        </div>

        {!image ? (
          <>
            <div
              className={`drop-zone${dragOver ? " drag-over" : ""}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleFile(e.target.files[0])}
                style={{ display: "none" }}
              />
              <div className="drop-icon">🖼</div>
              <h3>Drop an image here</h3>
              <p>or click to browse — JPG, PNG, WebP, GIF</p>
            </div>

            <div className="or-divider">or use a URL</div>

            <div className="url-row">
              <input
                className="url-input"
                type="text"
                placeholder="https://example.com/image.jpg"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUrlLoad()}
              />
              <button className="btn btn-primary" onClick={handleUrlLoad} disabled={!urlInput.trim()}>
                Load
              </button>
            </div>
            <p className="hint">⚠ URL images must be publicly accessible. For best results, upload the file directly.</p>
          </>
        ) : (
          <div className="preview-section">
            <div className="preview-wrap">
              <img className="preview-img" src={image.src} alt="Preview" />
              <div className="preview-meta">
                <span className="preview-name">{image.name}</span>
                <button className="btn-ghost btn" onClick={handleReset} style={{ height: 32, padding: "0 14px", fontSize: 12 }}>
                  Change image
                </button>
              </div>
            </div>

            <p className="modes-label">Output mode</p>
            <div className="modes-grid">
              {CAPTION_MODES.map((m) => (
                <button
                  key={m.id}
                  className={`mode-btn${mode === m.id ? " active" : ""}`}
                  onClick={() => { setMode(m.id); setResult(""); }}
                >
                  <span className="mode-icon">{m.icon}</span>
                  <span className="mode-name">{m.name}</span>
                  <span className="mode-desc">{m.desc}</span>
                </button>
              ))}
            </div>

            <button
              className="btn btn-primary"
              style={{ width: "100%", height: 48, fontSize: 14 }}
              onClick={handleGenerate}
              disabled={loading}
            >
              {loading ? "Generating..." : `Generate ${CAPTION_MODES.find(m2 => m2.id === mode)?.name}`}
            </button>

            {error && <div className="error-box">⚠ {error}</div>}

            {(loading || result) && (
              <div className="result-section">
                <div className="result-card">
                  <div className="result-header">
                    <span className="result-tag">{CAPTION_MODES.find(m2 => m2.id === mode)?.name}</span>
                    {result && (
                      <button className={`copy-btn${copied ? " copied" : ""}`} onClick={handleCopy}>
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    )}
                  </div>
                  {loading ? (
                    <>
                      <div className="loading-bar" />
                      <div className="loading-text">
                        Analyzing image<span className="dot-anim"><span>.</span><span>.</span><span>.</span></span>
                      </div>
                    </>
                  ) : (
                    <div className="result-body">
                      <p className="result-text">{result}</p>
                    </div>
                  )}
                </div>

                {result && (
                  <div className="reset-row">
                    <button className="btn btn-ghost" onClick={handleGenerate}>Regenerate</button>
                    <button className="btn btn-ghost" onClick={handleReset}>New image</button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}