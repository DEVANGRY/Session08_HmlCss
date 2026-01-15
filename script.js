// Chặn menu chuột phải
document.addEventListener("contextmenu", (e) => e.preventDefault());

// Chặn chọn văn bản (không tuyệt đối)
document.addEventListener("selectstart", (e) => e.preventDefault());

// Chặn kéo thả
document.addEventListener("dragstart", (e) => e.preventDefault());

document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();

    // F12 (trong trường hợp sử dụng F12 để mở DevTools)
    if (e.key === "F12") e.preventDefault();

    // Ctrl+Shift+I / J / C (Chrome/Edge)
    if (e.ctrlKey && e.shiftKey && (k === "i" || k === "j" || k === "c"))
        e.preventDefault();

    // Ctrl+U (view source)
    if (e.ctrlKey && k === "u") e.preventDefault();

    // Cmd+Opt+I (macOS)
    if (e.metaKey && e.altKey && k === "i") e.preventDefault();

    // Cmd+Opt+C (macOS - để chặn mở Inspect)
    if (e.metaKey && e.altKey && k === "c") e.preventDefault();

    // Cmd+Shift+I (macOS)
    if (e.metaKey && e.shiftKey && k === "i") e.preventDefault();
});
