<template>
    <div class="fv" aria-hidden="true">
        <div class="fv-canvas">
            <svg viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" class="fv-lines">
                <rect width="560" height="420" fill="#26384a"/>
                <g fill="none" stroke="#4a6178" stroke-width="2" stroke-dasharray="5 5">
                    <path d="M130 90 C130 140 90 150 90 190"/>
                    <path d="M130 90 C130 140 190 150 190 190"/>
                    <path d="M90 250 C90 290 140 300 140 330"/>
                    <path d="M190 250 C190 290 140 300 140 330"/>
                </g>
            </svg>
            <span class="fv-node fv-start"><i></i><i></i></span>
            <span class="fv-node fv-a"><i></i><i></i></span>
            <span class="fv-node fv-b"><i></i><i></i></span>
            <span class="fv-node fv-end"><i></i></span>
        </div>
        <div class="fv-phone">
            <b></b>
            <p class="fv-line fv-w1"></p>
            <p class="fv-opt fv-on"><em>1</em><i></i></p>
            <p class="fv-opt"><em>2</em><i></i></p>
            <p class="fv-opt"><em>3</em><i></i></p>
            <p class="fv-line fv-w2"></p>
        </div>
    </div>
</template>

<style scoped>
.fv { position: relative; width: 100%; max-width: 600px; aspect-ratio: 1.3; margin: 0 auto; border-radius: 12px; overflow: hidden; border: 1px solid rgba(169, 183, 198, 0.25); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.fv-canvas, .fv-lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.fv-node { position: absolute; width: 26%; padding: 0.5rem; border-radius: 8px; background: #121a23; border: 1px solid rgba(169, 183, 198, 0.3); display: grid; gap: 0.35rem; }
.fv-node i { display: block; height: 6px; border-radius: 3px; background: #4a6178; }
.fv-node i:first-child { width: 70%; background: #a9b7c6; }
.fv-start { left: 3%; top: 8%; border-color: #ff7a1a; }
.fv-a { left: 3%; top: 46%; }
.fv-b { left: 31%; top: 46%; }
.fv-end { left: 14%; top: 78%; width: 20%; }
.fv-phone { position: absolute; right: 7%; top: 9%; bottom: 9%; width: 36%; background: #fff; border-radius: 16px; border: 5px solid #121a23; padding: 0.9rem 0.7rem; display: grid; align-content: start; gap: 0.5rem; box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4); animation: fv-float 6s ease-in-out infinite; }
.fv-phone b { display: block; width: 30%; height: 5px; margin: 0 auto 0.3rem; border-radius: 3px; background: #d3dce6; }
.fv-line { margin: 0; height: 7px; border-radius: 3px; background: #d3dce6; }
.fv-w1 { width: 85%; } .fv-w2 { width: 55%; }
.fv-opt { margin: 0; display: flex; align-items: center; gap: 0.45rem; padding: 0.35rem 0.4rem; border-radius: 6px; background: #eef2f6; }
.fv-opt em { font-style: normal; font-size: 0.7rem; font-weight: 700; color: #1c2430; }
.fv-opt i { display: block; height: 6px; flex: 1; border-radius: 3px; background: #c0cbd7; }
.fv-on { background: #ff7a1a; }
.fv-on em { color: #121a23; } .fv-on i { background: rgba(18, 26, 35, 0.45); }
@keyframes fv-float { 50% { transform: translateY(-8px); } }
@media (prefers-reduced-motion: reduce) { .fv-phone { animation: none; } }
</style>
