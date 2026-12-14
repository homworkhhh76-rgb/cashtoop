(() => {
  "use strict";
  /* CashTop motion R62 — one choreography per page.
     Order: toolbars → KPI cards → panels → list rows. Rows or cards that arrive later (data loaded
     after the page opened) join the same sequence once. Only opacity/translate are animated. */

  const EASE = "cubic-bezier(.22,1,.36,1)";
  const DURATION = 155;
  const GROUPS = [
    {at: 0,   step: 30, max: 4, selector: [
      ".ct-product-catalog-header", ".ct-products-search-row", ".ct-catalog-head", ".ct-pos-toolbar",
      ".ct-sales-toolbar", ".ct-record-toolbar", ".ct-report-controls", ".ct-data-controls",
      ".ct-mobile-tx-search", ".dist-toolbar", ".dist-actions", ".osd-period", ".osd-section-heading",
      ".ct-section-title"].join(",")},
    {at: 50,  step: 45, max: 8, selector: ".ct-kpi-card,.osd-kpi,.summary-card,.osd-action"},
    {at: 110, step: 50, max: 5, selector: ".card,.panel,article,.support-card,.dist-card,.ct-checkout-rail,.ct-products-cart"},
    {at: 150, step: 24, max: 12, selector: [
      "tbody > tr", "#journal-body > *", ".ct-invoice-card", ".oscar-product-card",
      ".ct-mobile-sale-line"].join(",")}
  ];
  const EXCLUDED = [
    "[hidden]", "[aria-hidden='true']", "dialog", "[role='dialog']", ".fixed", ".ct-modal-layer",
    ".ct-win-window", ".ct-mobile-camera", ".searchable-dropdown-panel", "iframe", "script", "style"
  ].join(",");
  const LIMIT = navigator.connection?.saveData || navigator.hardwareConcurrency<=4 ? 4 : 9;               // total animated elements per page visit
  const LATE_DATA_WINDOW = 850;  // ms during which late data joins the choreography

  function enter(root) {
    if (!root || !Element.prototype.animate) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const seen = new WeakSet();
    const pageAnimations = new Set();
    function animate(node, frames, options) {
      const animation = node.animate(frames, options);
      pageAnimations.add(animation);
      const release = () => pageAnimations.delete(animation);
      animation.onfinish = release;
      animation.oncancel = release;
    }
    let frame = 0, passes = 0, count = 0, live = true;

    function run() {
      frame = 0;
      if (!live || reduced.matches || document.hidden || !root.isConnected || count >= LIMIT) return;
      const area = root.getBoundingClientRect();
      const top = Math.max(0, area.top), bottom = Math.min(innerHeight, area.bottom);
      const picked = new Set();
      const jobs = [];
      const late = passes > 0;

      GROUPS.forEach(group => {
        if (count + jobs.length >= LIMIT) return;
        let index = 0;
        for (const node of root.querySelectorAll(group.selector)) {
          if (count + jobs.length >= LIMIT || index >= group.max) break;
          if (seen.has(node) || node.closest(EXCLUDED)) continue;
          // A card that animates now carries its own header and rows with it.
          let nested = false;
          for (let p = node.parentElement; p && p !== root; p = p.parentElement) {
            if (picked.has(p)) { nested = true; break; }
          }
          if (nested) continue;
          const rect = node.getBoundingClientRect();
          if (rect.top >= bottom && node.matches("tbody > tr")) break;
          if (rect.height < 12 || rect.width < 20 || rect.bottom <= top || rect.top >= bottom ||
              rect.right <= 0 || rect.left >= innerWidth) continue;
          picked.add(node);
          jobs.push({node, delay: late ? 0 : Math.min(160, group.at + index * group.step)});
          index++;
        }
      });

      // Measure first, animate after, so layout reads never interleave with animation starts.
      for (const {node, delay} of jobs) {
        seen.add(node);
        count++;
        animate(node,
          [{opacity: 0, translate: "0 10px"}, {opacity: 1, translate: "0 0"}],
          {duration: DURATION, delay: Math.min(90,delay/2), easing: EASE, fill: "backwards"}
        );
      }
      passes++;
    }

    function schedule() { if (!frame && live && passes < 3 && count < LIMIT) frame = requestAnimationFrame(run); }

    // KPI numbers that change after first paint (loading → value) fade in place.
    function valueChanged(records) {
      for (const record of records) {
        const target = record.target.nodeType === 3 ? record.target.parentElement : record.target;
        const holder = target?.closest?.(".ct-kpi-card dd, .osd-kpi-value");
        if (!holder || !holder.isConnected) continue;
        const card = holder.closest(".ct-kpi-card,.osd-kpi") || holder;
        if (!seen.has(card)) continue;           // first paint is handled by the entry sequence
        const running = holder.getAnimations?.().length;
        if (running) continue;
        animate(holder,[{opacity: .35, translate: "0 4px"}, {opacity: 1, translate: "0 0"}],
          {duration: 240, easing: EASE});
      }
    }

    run();
    const added = new MutationObserver(records => {
      if (records.some(r => [...r.addedNodes].some(n => n.nodeType === Node.ELEMENT_NODE))) schedule();
    });
    added.observe(root, {childList: true, subtree: true});
    const stopLate = setTimeout(() => added.disconnect(), LATE_DATA_WINDOW);
    const values = new MutationObserver(valueChanged);
    if(LIMIT>4)for(const band of root.querySelectorAll(".ct-kpi-band,.osd-kpi"))values.observe(band,{characterData:true,subtree:true});

    const cancel = () => pageAnimations.forEach(a => a.cancel());
    reduced.addEventListener?.("change", cancel);
    addEventListener("beforeprint", cancel);

    return () => {
      live = false;
      clearTimeout(stopLate);
      if (frame) cancelAnimationFrame(frame);
      added.disconnect();
      values.disconnect();
      reduced.removeEventListener?.("change", cancel);
      removeEventListener("beforeprint", cancel);
      cancel();
    };
  }

  window.CashTopPageMotion = {enter};
})();
