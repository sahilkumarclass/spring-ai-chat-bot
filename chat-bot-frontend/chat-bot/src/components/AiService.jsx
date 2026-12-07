const API_URL = (import.meta.env.VITE_API_URL || "/api/v1/ai").replace(/\/$/, "");

async function postPrompt(endpoint, prompt) {
    const response = await fetch(`${API_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
    });

    const body = (await response.text()).trim();

    if (!response.ok) {
        let message = body;
        try {
            const errorPayload = JSON.parse(body);
            message = errorPayload.message || errorPayload.detail || body;
        } catch {
            // Keep the plain-text error body when the server does not return JSON.
        }
        throw new Error(message || `Request failed with status ${response.status}`);
    }

    if (!body) {
        throw new Error("The AI service returned an empty response.");
    }

    let payload = body;
    if (response.headers.get("content-type")?.includes("application/json")) {
        try {
            payload = JSON.parse(body);
        } catch {
            throw new Error("The AI service returned malformed JSON.");
        }
    }

    const result = endpoint === "chat"
        ? typeof payload === "string" ? payload : payload?.response
        : extractImage(payload);

    if (typeof result !== "string" || !result.trim()) {
        throw new Error(`The AI service returned an invalid ${endpoint === "chat" ? "chat" : "image"} response.`);
    }

    return result.trim();
}

function extractImage(payload) {
    if (typeof payload === "string") return payload;

    const output = payload?.result?.output
        ?? payload?.results?.[0]?.output
        ?? payload?.output;

    if (typeof output === "string") return output;

    return payload?.image
        ?? payload?.url
        ?? output?.url
        ?? output?.b64Json
        ?? output?.b64_json
        ?? null;
}

const AiService = {
    getResponse: (prompt) => postPrompt("chat", prompt),
    generateImage: (prompt) => postPrompt("response-image", prompt),
};

export default AiService;
