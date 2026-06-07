// Shared sidebar navigation for the Banshee documentation site.
(function () {
  const sections = [
    {
      title: "Overview",
      links: [
        { id: "index", label: "Introduction", href: "index.html" },
        { id: "architecture", label: "How Banshee Is Built", href: "architecture.html" },
      ],
    },
    {
      title: "Browser client",
      links: [
        { id: "userscript", label: "The In-Game Script", href: "userscript.html" },
        { id: "multibox", label: "Multibox (Sockets / Alts)", href: "multibox.html" },
        { id: "commands", label: "Chat Commands", href: "commands.html" },
        { id: "keybinds", label: "Keybinds & Toggles", href: "keybinds.html" },
      ],
    },
    {
      title: "Backend servers",
      links: [
        { id: "localhost-server", label: "Localhost Server", href: "localhost-server.html" },
        { id: "sessions", label: "Session Saver", href: "sessions.html" },
        { id: "sockets-server", label: "Socket Server (WASM pool)", href: "sockets-server.html" },
      ],
    },
    {
      title: "Full reference",
      links: [
        { id: "reference-features", label: "Features (menu & settings)", href: "reference-features.html" },
        { id: "reference-commands", label: "Commands (! / !!)", href: "reference-commands.html" },
      ],
    },
  ];

  function render(active) {
    const root = document.getElementById("sidebar");
    if (!root) return;

    let html = `
      <a class="brand" href="index.html">BANSHEE<span>.docs</span></a>
      <span class="tagline">An unofficial code tour of the Banshee zombs.io client</span>
      <nav>
    `;

    for (const section of sections) {
      html += `<h3>${section.title}</h3><ul>`;
      for (const link of section.links) {
        const cls = link.id === active ? ' class="active"' : "";
        html += `<li><a${cls} href="${link.href}">${link.label}</a></li>`;
      }
      html += `</ul>`;
    }

    html += `</nav>`;
    root.innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", () => {
    render(document.body.getAttribute("data-page"));
    if (window.hljs) {
      document.querySelectorAll("pre code").forEach((block) => window.hljs.highlightElement(block));
    }
  });
})();
