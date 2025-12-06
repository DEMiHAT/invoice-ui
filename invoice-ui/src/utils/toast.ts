export function showToast(message: string, type: "success" | "error" = "success") {
    const toastEl = document.getElementById("toast")!;
    const toastBody = document.getElementById("toast-message")!;

    toastBody.textContent = message;
    toastEl.className = `toast text-bg-${type === "success" ? "success" : "danger"} border-0`;

    const toast = new (window as any).bootstrap.Toast(toastEl);
    toast.show();
}
