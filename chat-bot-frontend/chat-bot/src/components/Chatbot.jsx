import { useState } from "react";
import AiService from "./AiService.jsx";

const modes = [
    { id: "text", label: "Text", icon: "text" },
    { id: "image", label: "Image", icon: "image" },
];

function Chatbot() {
    const [mode, setMode] = useState("text");
    const [prompt, setPrompt] = useState("");
    const [textResult, setTextResult] = useState("");
    const [imageResult, setImageResult] = useState("");
    const [resultPrompt, setResultPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        const cleanPrompt = prompt.trim();

        if (!cleanPrompt) {
            setError("Add a prompt first, and I’ll get started.");
            return;
        }

        setLoading(true);
        setError("");
        setTextResult("");
        setImageResult("");
        setResultPrompt(cleanPrompt);

        try {
            if (mode === "image") {
                const imageData = await AiService.generateImage(cleanPrompt);
                setImageResult(imageData);
            } else {
                const response = await AiService.getResponse(cleanPrompt);
                setTextResult(response);
            }
        } catch (requestError) {
            console.error(requestError);
            setError(
                mode === "image"
                    ? "The image couldn’t be generated. Please try again."
                    : "The response couldn’t be generated. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    };

    const imageSrc = imageResult
        ? imageResult.startsWith("data:") || imageResult.startsWith("http")
            ? imageResult
            : `data:image/png;base64,${imageResult}`
        : "";

    return (
        <main className="app-shell">
            <div className="workspace">
                <header className="topbar">
                    <a className="brand" href="#top" aria-label="Imagine AI home">
                        <span className="brand-mark" aria-hidden="true">
                            <SparkleIcon />
                        </span>
                        <span>imagine<span className="brand-accent">.</span></span>
                    </a>
                    <span className="topbar-note">
                        <span className="status-dot" aria-hidden="true" />
                        Your AI creative space
                    </span>
                </header>

                <section className="intro" id="top">
                    <span className="eyebrow">MAKE SOMETHING AMAZING</span>
                    <h1>Big ideas start<br className="desktop-break" /> with a prompt.</h1>
                    <p>Ask a question or bring an image to life. Your next idea is one prompt away.</p>
                </section>

                <section className="composer-card" aria-label="AI prompt composer">
                    <div className="mode-switch" role="group" aria-label="Choose what to generate">
                        {modes.map((item) => (
                            <button
                                className={`mode-button${mode === item.id ? " is-active" : ""}`}
                                key={item.id}
                                type="button"
                                aria-pressed={mode === item.id}
                                disabled={loading}
                                onClick={() => {
                                    setMode(item.id);
                                    setError("");
                                }}
                            >
                                {item.icon === "text" ? <TextIcon /> : <ImageIcon />}
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <form className="prompt-form" onSubmit={handleSubmit}>
                        <label className="prompt-label" htmlFor="prompt">
                            {mode === "image" ? "Describe the image you have in mind" : "What would you like to know?"}
                        </label>
                        <textarea
                            id="prompt"
                            className="prompt-input"
                            placeholder={mode === "image"
                                ? "A tiny cabin in a forest, glowing beneath a starry sky…"
                                : "Ask a question, explore an idea, or get a little help…"}
                            value={prompt}
                            onChange={(event) => {
                                setPrompt(event.target.value);
                                if (error) setError("");
                            }}
                            rows={3}
                            maxLength={mode === "image" ? 1000 : 2000}
                            disabled={loading}
                        />
                        <div className="composer-footer">
                            <span className="prompt-hint">
                                {mode === "image" ? "A clear description makes a better image." : "Be as specific or as curious as you like."}
                            </span>
                            <button className="generate-button" type="submit" disabled={loading}>
                                {loading ? (
                                    <>
                                        <span className="button-spinner" aria-hidden="true" />
                                        {mode === "image" ? "Creating image" : "Thinking"}
                                    </>
                                ) : (
                                    <>
                                        {mode === "image" ? <ImageIcon /> : <SparkleIcon />}
                                        {mode === "image" ? "Generate image" : "Ask AI"}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </section>

                {error && <p className="error-message" role="alert">{error}</p>}

                {loading && (
                    <section className="result-card loading-card" aria-live="polite" aria-busy="true">
                        <span className="large-spinner" aria-hidden="true" />
                        <p>{mode === "image" ? "Bringing your idea to life…" : "Putting a thoughtful answer together…"}</p>
                    </section>
                )}

                {!loading && mode === "text" && textResult && (
                    <section className="result-card" aria-live="polite">
                        <div className="result-heading">
                            <span className="result-icon"><SparkleIcon /></span>
                            <div>
                                <span className="result-kicker">YOUR RESPONSE</span>
                                <h2>Here’s what I found</h2>
                            </div>
                        </div>
                        <p className="text-result">{textResult}</p>
                    </section>
                )}

                {!loading && mode === "image" && imageSrc && (
                    <section className="result-card image-result-card" aria-live="polite">
                        <div className="result-heading image-result-heading">
                            <span className="result-icon"><ImageIcon /></span>
                            <div>
                                <span className="result-kicker">YOUR CREATION</span>
                                <h2>Made from your imagination</h2>
                            </div>
                            <a className="download-link" href={imageSrc} download="imagine-creation.png">
                                <DownloadIcon />
                                Download
                            </a>
                        </div>
                        <div className="image-frame">
                            <img src={imageSrc} alt={`AI generated image: ${resultPrompt}`} />
                        </div>
                        <p className="image-caption">“{resultPrompt}”</p>
                    </section>
                )}

                {!loading && !error && !(mode === "image" ? imageSrc : textResult) && (
                    <section className="empty-state" aria-live="polite">
                        <div className="empty-art" aria-hidden="true">
                            <span className="empty-art-orbit orbit-one" />
                            <span className="empty-art-orbit orbit-two" />
                            <span className="empty-art-core"><SparkleIcon /></span>
                        </div>
                        <h2>Your next idea starts here</h2>
                        <p>{mode === "image"
                            ? "Describe a scene, a character, or a feeling and see it come to life."
                            : "Send a prompt above to get a clear, helpful answer."}</p>
                    </section>
                )}

                <footer className="page-footer">Made for curious minds <span aria-hidden="true">✦</span></footer>
            </div>
        </main>
    );
}

function SparkleIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2.8 14.35 9.65 21.2 12l-6.85 2.35L12 21.2l-2.35-6.85L2.8 12l6.85-2.35L12 2.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="m19 2 .65 2.35L22 5l-2.35.65L19 8l-.65-2.35L16 5l2.35-.65L19 2Z" fill="currentColor" />
        </svg>
    );
}

function TextIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4.5 6.5h15M8 10.5h11.5M8 14.5h11.5M4.5 18.5h15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
    );
}

function ImageIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3.5" y="4" width="17" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
            <circle cx="9" cy="9.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="m5 17 4.2-4.2a1.2 1.2 0 0 1 1.7 0l1.6 1.6 2.3-2.3a1.2 1.2 0 0 1 1.7 0L20 15.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function DownloadIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 16v3.5h15V16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default Chatbot;
