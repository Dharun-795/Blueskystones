// @ts-nocheck
"use client";

import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Floo.design landing scroll component + non-intrusive scroll animation controller
 * for Blue Sky Stones that applies the signature damped scroll physics and
 * blur-to-crisp staggered reveals without changing the current site design.
 */
export interface FlooLandingScrollProps {
  className?: string;
}

const W = 1440;
const H = 1036;
const STORY = 2600;

const CSS = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:opsz,wght@6..72,400..500&display=swap');
.fld{--ink:#141414;--btn:#1e1e1e;--olive:#8fa17f;--olive-d:#627e4a;--green:#7d8954;--red:#9b4a4a;--blue:#91ace9;--blue-bg:#e7f0fc;--claude:#d97757}
.fld *{box-sizing:border-box;margin:0;padding:0}
.fld::-webkit-scrollbar{display:none}
.fld-body{width:1440px;font-family:Inter,system-ui,sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;background:#fdfdfd;height:3636px;margin:0 auto;position:relative}
.fld .stage{position:sticky;top:var(--st,0px);width:1440px;height:1036px;overflow:hidden}
.fld svg.i{width:1em;height:1em;fill:currentColor;display:block}
.fld .serif{font-family:Newsreader,'Times New Roman',serif;font-variation-settings:'opsz' 72;font-weight:450;letter-spacing:-.05em}
.fld .sky{position:absolute;left:-2px;top:0;width:1412px;height:1001px;background:url(https://cdn.21st.dev/assets/mirror/11/11c45a6d4420c8c16a29142d3752c02cb4036f56744dcbbbd028bbae1dbed0b1.jpg) no-repeat 0 0/1412px 1001px;pointer-events:none}
.fld .nav{position:absolute;inset:0 0 auto 0;height:110px;z-index:5}
.fld .logo{position:absolute;left:44px;top:39px;display:flex;align-items:center;gap:10px;color:#121212;text-decoration:none}
.fld .logo .tile{width:28px;height:28px;display:block;border-radius:8px;box-shadow:0 1px 2px rgba(10,20,30,.12)}
.fld .logo .wm{display:flex;align-items:baseline;gap:1px}
.fld .logo .wm svg{height:19px;width:44.2px;display:block;fill:#121212;transform:translateY(1px)}
.fld .logo .wm span{font-size:20px;font-weight:500;letter-spacing:-.04em;color:#121212;line-height:1}
.fld .pill{position:absolute;left:575px;top:26px;height:56px;padding:4px;display:flex;gap:5px;background:#fff;border-radius:13px;box-shadow:0 1px 2px rgba(20,30,40,.06)}
.fld .pb{width:46px;height:48px;border-radius:10px;display:grid;place-items:center;font-size:14px;color:#151515;cursor:pointer;transition:background .2s}
.fld .pb:hover{background:#f3f3ef}
.fld .pb.on{background:#1b1b1b;color:#fff;font-size:18px}
.fld .pb.soft{background:#f6f6f1}
.fld .wl{position:absolute;left:1243px;top:30px;width:125px;height:48px;border-radius:7px;background:#fff;display:grid;place-items:center;font-size:12.5px;color:#151515;box-shadow:0 1px 2px rgba(20,30,40,.05);cursor:pointer;text-decoration:none}
.fld .msg{position:absolute;background:#f4f4f4;border-radius:9px;padding:9px 11px}
.fld .msg .t{display:flex;align-items:center;gap:6px;font-size:10px;font-weight:600}
.fld .msg .t span{font-weight:400;color:#bdbdbd;font-size:8px}
.fld .msg .t svg{margin-left:auto;width:11px;height:11px;color:#9aa3b5}
.fld .msg p{font-size:10px;margin-top:5px;color:#262626}
.fld .msg p b{font-weight:500;color:#3b55f0}
.fld .lookup{position:absolute;display:flex;align-items:center;gap:4px;height:19px;padding:0 7px;border-radius:9px;background:#fbfdfb;color:#7f9a57;font-size:8.5px;box-shadow:0 0 0 1px #f0f3ec;white-space:nowrap}
.fld .lookup svg{width:9px;height:9px;color:#b9c9a6}
.fld .found{position:absolute;font-size:10px;color:#4a4a4a;background:#fff;border-radius:9px;padding:9px 11px;line-height:1.35}
.fld .found p{overflow:hidden}
.fld .found p+p{margin-top:12px}
.fld .hero{position:absolute;left:16px;top:16px;width:1408px;height:1000px;border-radius:38px;overflow:hidden;background:#a7cbe0;z-index:2}
.fld .scene{position:absolute;left:0;top:0;width:1408px;height:1000px;transform-origin:50% 100%}
.fld .grass{position:absolute;left:-2px;top:600px;width:1412px;height:401px;background:url(https://cdn.21st.dev/assets/mirror/f0/f0a14beb1df62be62358a7bbc2d92f0f96c1d00acf14fe52683dcebd3fd3e7d0.png) no-repeat 0 0/1412px 401px;z-index:3;pointer-events:none}
.fld .badge{position:absolute;left:0;right:0;margin:0 auto;width:max-content;top:177px;height:29px;padding:0 9px;display:flex;align-items:center;gap:6px;background:#fff;border-radius:4px;font-size:10.5px;color:#161616;white-space:nowrap;z-index:4}
.fld .badge .mk{width:14px;height:14px;background:var(--claude);color:#fff;display:grid;place-items:center;border-radius:2px;font-size:10px}
.fld .mono{font-family:'JetBrains Mono',monospace;font-size:10px;color:#3d4450;letter-spacing:0}
.fld .h1{position:absolute;left:0;right:0;top:239px;text-align:center;font-size:74px;line-height:78px;color:#111;z-index:4}
.fld .h1 span,.fld .h2 span{display:block}
.fld .cta{position:absolute;left:0;right:0;margin:0 auto;top:496px;width:158px;height:58px;border-radius:9px;background:var(--btn);color:#fff;display:grid;place-items:center;font-size:14px;z-index:4;cursor:pointer;text-decoration:none}
.fld .h2{position:absolute;left:0;right:0;top:198px;text-align:center;font-size:50px;line-height:51px;color:#121212;z-index:4;opacity:0}
.fld .crm{position:absolute;left:358px;top:629px;width:686px;height:380px;border-radius:27px;background:rgba(244,245,245,.97);z-index:2;box-shadow:0 20px 50px -30px rgba(30,50,70,.35)}
.fld .who{position:absolute;left:27px;top:26px;height:40px;border-radius:22px;background:#fff;display:flex;align-items:center;gap:8px;padding:0 16px 0 7px}
.fld .who svg{width:25px;height:25px;border-radius:7px}
.fld .who b{display:block;font-size:9.5px;font-weight:600;letter-spacing:-.01em;line-height:1.15}
.fld .who small{display:block;font-size:8.5px;color:#9a9a9a;line-height:1.15}
.fld .board{position:absolute;right:42px;top:40px;display:flex;align-items:center;gap:7px;font-size:25px;letter-spacing:-.03em}
.fld .board em{font-style:normal;color:#b9b9b9}
.fld .board svg{width:11px;height:11px}
.fld .sc{position:absolute;background:#fdfdfd;border-radius:12px}
.fld .s1{left:27px;top:98px;width:235px;height:97px}
.fld .s2{left:27px;top:199px;width:235px;height:140px}
.fld .sc .lb{position:absolute;left:11px;top:11px;font-size:12px;color:#b8b8b8}
.fld .sc .ct{position:absolute;right:11px;top:11px;font-size:12px;color:#a8a8a8}
.fld .num{position:absolute;top:46px;font-size:31px;line-height:1;letter-spacing:-.04em}
.fld .num small{display:block;font-size:8.5px;letter-spacing:0;margin-top:3px}
.fld .n1{left:11px;color:var(--green)}
.fld .n2{left:88px;color:#141414}
.fld .n3{left:166px;color:var(--red)}
.fld .big{position:absolute;left:11px;top:48px;font-size:31px;color:var(--green);letter-spacing:-.04em}
.fld .avs{position:absolute;left:276px;top:98px;width:57px;height:240px;background:#fdfdfd;border-radius:12px}
.fld .avs i{position:absolute;left:16px;width:25px;height:25px;border-radius:50%;background:#262626 center/cover;display:grid;place-items:center;font-size:12px;color:#fff}
.fld .chat{position:absolute;left:344px;top:98px;width:299px;height:240px;background:#fdfdfd;border-radius:12px}
.fld .cur{position:absolute;left:0;top:0;z-index:6;pointer-events:none;opacity:0}
.fld .cur svg{width:16px;height:16px;display:block;filter:drop-shadow(0 1px 1px rgba(0,0,0,.18))}
.fld .cur span{position:absolute;left:13px;top:13px;height:19px;padding:0 7px;border-radius:6px;background:var(--claude);color:#fff;font-size:9.5px;font-weight:500;display:flex;align-items:center;white-space:nowrap}
.fld .hint{position:absolute;left:0;right:0;margin:0 auto;top:930px;width:22px;height:34px;border:2px solid rgba(255,255,255,.9);border-radius:12px;z-index:5;opacity:0}
.fld .hint i{position:absolute;left:50%;top:7px;width:3px;height:7px;margin-left:-1.5px;border-radius:2px;background:#fff;animation:wheel 1.6s cubic-bezier(.5,0,.3,1) infinite}
@keyframes wheel{0%{transform:translateY(0);opacity:0}25%{opacity:1}70%{transform:translateY(9px);opacity:0}100%{opacity:0}}
.fld.still .hint i{animation:none;opacity:1}
.fld .panel{position:absolute;left:16px;top:415px;width:697px;height:601px;border-radius:34px;background:#fafafa;z-index:1;opacity:0}
.fld .tabs{position:absolute;left:0;right:0;top:0;height:92px;border-bottom:1.5px solid #ececec}
.fld .tab{position:absolute;top:36px;cursor:pointer}
.fld .tab b{display:block;font-size:12px;font-weight:400;color:#1a1a1a;transition:color .25s}
.fld .tab small{display:block;margin-top:6px;font-size:10.5px;color:#8d8d8d}
.fld .tab.off b{color:#9c9c9c}
.fld .bar{position:absolute;bottom:-1.5px;height:1.5px;overflow:hidden}
.fld .bar i{position:absolute;inset:0 auto 0 0;width:0;background:var(--olive-d)}
.fld .copy{position:absolute;left:33px;top:350px}
.fld .copy h3{position:relative;top:9px;font-size:50px;line-height:1;color:#111}
.fld .copy p{margin-top:32px;font-size:14px;line-height:18px;color:#3c3c3c;letter-spacing:-.005em}
.fld .copy a{position:absolute;left:0;top:158px;height:58px;padding:0 30px;border-radius:9px;background:var(--btn);color:#fff;display:grid;place-items:center;font-size:14px;white-space:nowrap;cursor:pointer}
.fld .pic{position:absolute;left:727px;top:415px;width:697px;height:601px;border-radius:38px;overflow:hidden;z-index:1;background:#b8d4e2;opacity:0}
.fld .rock,.fld .rockfg{position:absolute;left:0;width:698px;background-repeat:no-repeat;transform-origin:50% 100%}
.fld .rock{top:0;height:601px;background-image:url(https://cdn.21st.dev/assets/mirror/eb/ebbd2f311e36e48571c9f30f9933d22ba17cca7a3b5f6d3c1a4b52462fc58ccb.jpg);background-size:698px 601px}
.fld .rockfg{top:300px;height:301px;background-image:url(https://cdn.21st.dev/assets/mirror/92/92138436e33b5d007103fb5d96f1c0d53a7634b625d8ca85f5f52bc48a7afe7c.png);background-size:698px 301px;z-index:3;pointer-events:none}
.fld .glass{position:absolute;left:187px;top:85px;width:351px;height:345px;border-radius:24px;background:rgba(246,248,248,.82);backdrop-filter:blur(14px);z-index:2;box-shadow:0 20px 50px -30px rgba(30,50,70,.35)}
.fld .ch{position:absolute;left:20px;top:23px;height:41px;padding:0 7px;display:flex;align-items:center;gap:8px;background:#f9f9f9;border-radius:9px;box-shadow:0 0 0 1px #f1f1f1}
.fld .ch span{width:26px;height:26px;border-radius:6px;display:grid;place-items:center;font-size:11px;color:#161616}
.fld .ch span.on{background:#1b1b1b;color:#fff}
.fld .gav{position:absolute;left:22px;top:89px;width:31px;height:31px;border-radius:50%;background:#ddd center/cover;box-shadow:0 0 0 2px #fff}
.fld .gav::after{content:"";position:absolute;right:-1px;top:1px;width:7px;height:7px;border-radius:50%;background:#7cc36a;box-shadow:0 0 0 1.5px #fff}
.fld .ints{position:absolute;left:140px;top:92px;width:416px;display:grid;grid-template-columns:1fr 1fr;gap:6px;z-index:2}
.fld .int{height:68px;border-radius:5px;background:rgba(255,255,255,.93);display:flex;align-items:center;gap:12px;padding:0 13px;box-shadow:0 1px 2px rgba(30,50,80,.05)}
.fld .int .ic{width:40px;height:40px;border-radius:8px;background:var(--blue-bg);color:var(--blue);display:grid;place-items:center;font-size:19px}
.fld .int b{display:block;font-size:13.5px;font-weight:500;letter-spacing:-.02em}
.fld .int small{display:block;font-size:12.5px;color:#a4a4a4;margin-top:2px}
.fld .wire{position:absolute;left:347px;top:316px;width:1px;height:35px;background:linear-gradient(#c9d6ef,#e9d6c9);z-index:2;transform-origin:50% 0}
.fld .ai{position:absolute;left:261px;top:351px;width:171px;height:53px;border-radius:11px;padding:2px;background:linear-gradient(90deg,#b9cdf5,#f3cdb4);z-index:2}
.fld .ai div{height:100%;border-radius:9px;background:#fff;display:flex;align-items:center;justify-content:center;gap:16px}
.fld .ai span{width:34px;height:34px;display:grid;place-items:center;font-size:21px;color:#151515}
.fld .ai span.cl{color:var(--claude)}
.fld{position:relative;width:100%;height:100vh;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;overscroll-behavior:contain;background:#fdfdfd}`;

/**
 * Global scroll animation controller for Blue Sky Stones:
 * Uses the exact damped rAF scroll physics (sC += (sT - sC) * 0.12) and
 * cubic-bezier blur-to-crisp reveal animations from FlooLandingScroll
 * without altering the current layout or color theme.
 */
export function FlooScrollController() {
  const location = useLocation();

  useEffect(() => {
    let rafId = 0;
    let sT = window.scrollY;
    let sC = window.scrollY;

    // 1. Bidirectional Damped Scroll Physics for Hero Wallpaper (keeps hero text & content 100% visible and sharp)
    const updateHeroScroll = () => {
      sT = window.scrollY;
      sC += (sT - sC) * 0.14;
      if (Math.abs(sT - sC) < 0.15) sC = sT;

      const heroSection = document.querySelector('[data-floo-hero]');
      const heroContent = document.querySelector('[data-floo-hero-content]');
      const heroHint = document.querySelector('[data-floo-hero-hint]');
      const heroLayers = document.querySelectorAll('[data-floo-hero-bg]');

      if (heroSection) {
        const progress = Math.min(1, Math.max(0, sC / 520));
        const eased = 1 - Math.pow(1 - progress, 3);

        // Keep top hero text, search bar, and stats 100% visible & crisp on both mobile and desktop
        if (heroContent) {
          heroContent.style.transform = 'none';
          heroContent.style.opacity = '1';
          heroContent.style.filter = 'none';
        }
        if (heroHint) {
          const hintOpacity = Math.max(0, 1 - progress * 4.5);
          heroHint.style.opacity = hintOpacity.toFixed(3);
        }
        heroLayers.forEach((layer) => {
          const isActive = layer.getAttribute('data-active') === 'true';
          const baseScale = isActive ? 1.02 : 1;
          layer.style.transform = `scale(${(baseScale + 0.05 * eased).toFixed(4)})`;
        });
      }

      if (Math.abs(sT - sC) >= 0.15) {
        rafId = requestAnimationFrame(updateHeroScroll);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateHeroScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateHeroScroll();

    // 2. Continuous Bidirectional Scroll Reveal (Never hides any element that is partially on screen)
    const observedSet = new WeakSet();
    const io = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('floo-revealed');
          } else {
            const rect = entry.boundingClientRect;
            // Only reset when completely outside the viewport so content never vanishes while being read
            if (rect.bottom < -24 || rect.top > vh + 24) {
              entry.target.classList.remove('floo-revealed');
            }
          }
        });
      },
      { threshold: 0, rootMargin: '40px 0px 40px 0px' }
    );

    const registerTargets = () => {
      const targets = Array.from(
        document.querySelectorAll('.product-card-clean, .section-header, [data-floo-reveal]')
      );
      const vh = window.innerHeight;
      targets.forEach((el, idx) => {
        if (observedSet.has(el)) return;
        observedSet.add(el);
        el.classList.add('floo-will-reveal');
        el.style.setProperty('--floo-delay', `${(idx % 4) * 45}ms`);
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          el.classList.add('floo-revealed');
        }
        io.observe(el);
      });
    };

    registerTargets();

    // Watch for dynamically filtered/loaded cards (e.g. changing category tabs or clicking Load Next)
    const mo = new MutationObserver(() => {
      registerTargets();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      mo.disconnect();
    };
  }, [location.pathname]);

  return null;
}

export function FlooLandingScroll({ className = "" }: FlooLandingScrollProps) {
  const box = useRef<HTMLDivElement>(null);

  return (
    <div ref={box} className={`fld ${className}`}>
      <style>{CSS}</style>
    </div>
  );
}

export default FlooLandingScroll;

