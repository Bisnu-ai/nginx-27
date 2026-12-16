document.addEventListener("DOMContentLoaded", () => {
  const originEl = document.getElementById("origin-value");
  const pathEl = document.getElementById("path-value");
  const protocolEl = document.getElementById("protocol-value");

  if (originEl) originEl.textContent = window.location.origin;
  if (pathEl) pathEl.textContent = window.location.pathname;
  if (protocolEl) protocolEl.textContent = window.location.protocol.replace(":", "").toUpperCase();

  const form = document.getElementById("tester-form");
  const methodSelect = document.getElementById("method-select");
  const pathInput = document.getElementById("path-input");
  const resultBox = document.getElementById("tester-result");
  const resultStatus = document.getElementById("result-status");
  const resultTime = document.getElementById("result-time");
  const resultHeaders = document.getElementById("result-headers");

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      pathInput.value = chip.dataset.path;
      form.requestSubmit();
    });
  });

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const method = methodSelect.value;
      const targetPath = pathInput.value.trim() || "/";

      resultBox.classList.remove("hidden");
      resultStatus.textContent = "Loading...";
      resultStatus.className = "status-pill";
      resultTime.textContent = "";
      resultHeaders.textContent = "";

      const start = performance.now();
      try {
        const res = await fetch(targetPath, { method });
        const elapsed = Math.round(performance.now() - start);

        resultStatus.textContent = `${res.status} ${res.statusText || ""}`.trim();
        if (res.status >= 500) {
          resultStatus.classList.add("error");
        } else if (res.status >= 400 || res.status >= 300) {
          resultStatus.classList.add("warn");
        }

        resultTime.textContent = `${elapsed} ms`;

        const headersList = [];
        res.headers.forEach((value, key) => {
          headersList.push(`${key}: ${value}`);
        });
        resultHeaders.textContent =
          headersList.length > 0
            ? headersList.join("\n")
            : "(No response headers exposed — note: file:// has no HTTP headers)";
      } catch (err) {
        const elapsed = Math.round(performance.now() - start);
        resultStatus.textContent = "Request Failed";
        resultStatus.classList.add("error");
        resultTime.textContent = `${elapsed} ms`;
        resultHeaders.textContent = `${err.message}\n\nTip: Serve this folder over HTTP with Nginx (e.g., http://localhost:8080) rather than opening index.html via file://.`;
      }
    });
  }

  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.copy;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      try {
        await navigator.clipboard.writeText(codeEl.textContent);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1500);
      } catch {
        btn.textContent = "Failed";
      }
    });
  });
});
