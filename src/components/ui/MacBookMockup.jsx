import React from "react";

// Clean MacBook mockup drawn with CSS only (no third-party image).
// All sizes use cqw so the whole device scales with its container width.
const css = `
.mac-mock{container-type:inline-size;width:100%;padding:0 3.2cqw 1.2cqw}
.mac-lid{position:relative;background:linear-gradient(180deg,#2a2d33 0%,#15171b 100%);border-radius:1.7cqw 1.7cqw .5cqw .5cqw;padding:2.5cqw 1.25cqw 1.5cqw;box-shadow:inset 0 0 0 .12cqw #3a3e46,inset 0 .15cqw 0 rgba(255,255,255,.08)}
.mac-notch{position:absolute;top:2.5cqw;left:50%;transform:translateX(-50%);width:10cqw;height:1.7cqw;background:#0b0c0f;border-radius:0 0 .7cqw .7cqw;z-index:2}
.mac-cam{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:.5cqw;height:.5cqw;border-radius:50%;background:radial-gradient(circle at 35% 35%,#3b5b86 0%,#14243d 55%,#05080f 100%);box-shadow:0 0 0 .1cqw #0a0c10}
.mac-screen{position:relative;overflow:hidden;border-radius:.35cqw;background:#fff;aspect-ratio:16/10}
.mac-screen>img,.mac-screen>video{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.mac-base{position:relative;margin:0 -3.2cqw;height:2.3cqw;border-radius:0 0 1.6cqw 1.6cqw;background:linear-gradient(180deg,#e3e5e9 0%,#c9ccd2 45%,#a7abb3 100%);box-shadow:inset 0 .12cqw 0 #f4f5f7,0 1.6cqw 2.8cqw -1.2cqw rgba(15,23,42,.38),0 .4cqw .8cqw -.3cqw rgba(15,23,42,.22)}
.mac-base::after{content:"";position:absolute;left:0;right:0;bottom:0;height:.45cqw;border-radius:0 0 1.6cqw 1.6cqw;background:linear-gradient(180deg,rgba(120,125,135,.35),rgba(90,95,105,.55))}
.mac-lip{position:absolute;left:50%;top:0;transform:translateX(-50%);width:13cqw;height:.75cqw;border-radius:0 0 1cqw 1cqw;background:linear-gradient(180deg,#9ea3ac,#b9bdc5)}
`;

let injected = false;
const inject = () => {
  if (injected || typeof document === "undefined") return;
  if (!document.getElementById("mac-mock-css")) {
    const s = document.createElement("style");
    s.id = "mac-mock-css";
    s.textContent = css;
    document.head.appendChild(s);
  }
  injected = true;
};

const MacBookMockup = ({ children, className = "" }) => {
  inject();
  return (
    <div className={`mac-mock ${className}`.trim()}>
      <div className="mac-lid">
        <div className="mac-notch" aria-hidden="true">
          <span className="mac-cam" />
        </div>
        <div className="mac-screen">{children}</div>
      </div>
      <div className="mac-base" aria-hidden="true">
        <span className="mac-lip" />
      </div>
    </div>
  );
};

export default MacBookMockup;
