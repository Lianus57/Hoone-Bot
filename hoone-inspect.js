/*
 * HOONE page diagnostics helper
 * Run only on hoone.net in your own browser session.
 * This reports page structure; it does not drive, click, or alter rankings.
 */
(() => {
  const old = document.getElementById("__hoone_diag_panel");
  if (old) { old.remove(); return; }

  const panel = document.createElement("section");
  panel.id = "__hoone_diag_panel";
  Object.assign(panel.style, {
    position:"fixed", zIndex:"2147483647", left:"10px", right:"10px",
    bottom:"10px", maxHeight:"48vh", overflow:"auto",
    background:"#081522", color:"#eaf4ff", border:"2px solid #43a5ff",
    borderRadius:"12px", padding:"12px", font:"13px system-ui",
    boxShadow:"0 8px 32px #000b"
  });

  const title = document.createElement("b");
  title.textContent = "HOONE CONNECTOR · Diagnose";
  panel.appendChild(title);

  const close = document.createElement("button");
  close.textContent = "Schließen";
  Object.assign(close.style, {float:"right",padding:"5px 9px"});
  close.onclick = () => panel.remove();
  panel.appendChild(close);

  const out = document.createElement("pre");
  Object.assign(out.style, {
    whiteSpace:"pre-wrap", overflowWrap:"anywhere",
    font:"12px ui-monospace,monospace", color:"#b9d7f2"
  });

  const canvases = [...document.querySelectorAll("canvas")].map((c,i) => ({
    index:i, width:c.width, height:c.height,
    cssWidth:Math.round(c.getBoundingClientRect().width),
    cssHeight:Math.round(c.getBoundingClientRect().height),
    webgl:!!(c.getContext("webgl") || c.getContext("webgl2"))
  }));

  const buttons = [...document.querySelectorAll("button,[role=button],input")]
    .filter(e => {
      const r=e.getBoundingClientRect();
      return r.width>0 && r.height>0;
    }).map((e,i) => ({
      index:i, tag:e.tagName, role:e.getAttribute("role"),
      text:(e.innerText || e.getAttribute("aria-label") || e.value || "")
        .trim().slice(0,80),
      rect:(() => { const r=e.getBoundingClientRect();
        return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];
      })()
    }));

  const info = {
    page: location.origin + location.pathname,
    title: document.title,
    viewport: [innerWidth, innerHeight],
    canvases,
    visibleControls: buttons,
    touchPoints: navigator.maxTouchPoints,
    note: "Nur Seitenstruktur. Keine Eingaben, keine Ranglistenänderungen."
  };

  out.textContent = JSON.stringify(info,null,2);
  panel.appendChild(out);

  const copy = document.createElement("button");
  copy.textContent = "Diagnose kopieren";
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(out.textContent);
      copy.textContent = "Kopiert";
    } catch {
      copy.textContent = "Bitte Text markieren und kopieren";
    }
  };
  panel.appendChild(copy);
  document.body.appendChild(panel);
})();
