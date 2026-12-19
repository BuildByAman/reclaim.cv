const tickerButton = document.getElementById("pauseBelts");
tickerButton.onclick = () => {
  tickerButton.textContent = document
    .getElementById("streams")
    .classList.toggle("paused")
    ? "Resume tickers"
    : "Pause tickers";
};
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sky = document.createElement("div");
  sky.className = "sky";
  sky.setAttribute("aria-hidden", "true");
  document.querySelector("header").prepend(sky);
  for (let n = 0; n < 85; n++) {
    const star = document.createElement("i");
    const size = 1 + Math.random() * 2;
    star.style.cssText =
      "width:" +
      size +
      "px;height:" +
      size +
      "px;left:" +
      Math.random() * 100 +
      "%;top:" +
      Math.random() * 100 +
      "%;--speed:" +
      (5 + Math.random() * 10) +
      "s;--delay:-" +
      Math.random() * 16 +
      "s";
    sky.append(star);
  }
  if (!window.Motion) return;
  const { animate, inView, stagger } = Motion;
  const reveal = (target, delay = 0) => {
    if (!reduced.matches)
      animate(
        target,
        { opacity: [0, 1], y: [28, 0], filter: ["blur(6px)", "blur(0px)"] },
        { duration: 0.72, ease: [0.16, 1, 0.3, 1], delay },
      );
  };
  reveal("h1 > *, .actions", stagger(0.13));
  if (!reduced.matches)
    animate(
      "nav",
      { opacity: [0, 1], top: [-35, 12] },
      { type: "spring", stiffness: 130, damping: 19 },
    );
  inView(
    "section h2,.story,.mock,details,.final h2,footer > div",
    (node) => {
      reveal(node);
    },
    { amount: 0.1 },
  );
})();
