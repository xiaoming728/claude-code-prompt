/** 从按钮里迸出一把星星，取自 mstack 站点。系统开了「减少动态效果」时不播放。 */
export function burst(from: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = from.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    const star = document.createElement("i");
    star.className = "spark";
    star.textContent = "★";
    star.style.left = `${r.left + r.width / 2}px`;
    star.style.top = `${r.top + r.height / 2}px`;
    document.body.append(star);
    const angle = (i / 16) * Math.PI * 2;
    const reach = 60 + Math.random() * 70;
    const x = Math.cos(angle) * reach;
    const y = Math.sin(angle) * reach;
    star.animate(
      [
        { transform: "translate(-50%, -50%) scale(.2)", opacity: 1 },
        { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.1) rotate(140deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${x * 1.15}px), calc(-50% + ${y + 70}px)) scale(.5) rotate(260deg)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 300, easing: "cubic-bezier(.2, .7, .3, 1)" },
    ).onfinish = () => star.remove();
  }
}
