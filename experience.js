/* V10: The Invisible Work. Real evidence, reversible decisions and contextual traces. */
(()=>{
const css=`
:root{--paper:#faf8f5;--ink:#382f29;--muted:#66625a;--rule:#c8c0b2;--light:#eee5db;--night:#e8ded2;--acid:#a98569;--red:#80634e;--signal:#80634e;--rail:0px;--accent:#80634e!important;--sans:Arial,"Noto Sans TC",system-ui,sans-serif;--serif:Georgia,"Noto Serif TC",serif}
html{scroll-padding-top:70px}body{background:var(--paper);color:var(--ink)}.shell{display:block}.rail{position:sticky;top:0;z-index:20;height:auto;max-height:none;overflow:visible;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:18px;padding:10px clamp(16px,4vw,64px);background:var(--paper);border:0;border-bottom:1px solid var(--ink);view-transition-name:portfolio-rail}.rail-nav{display:flex;justify-content:center;gap:clamp(10px,2.6vw,40px);width:auto;grid-row:auto;grid-column:auto}.rail-nav a{font:700 11px/1.2 var(--mono);min-height:38px;white-space:nowrap;border:0;padding:4px}.rail-nav a:before{display:none}.rail-nav a[aria-current=page]{box-shadow:inset 0 -2px var(--red);color:var(--red)}.rail-bottom{margin:0;padding:0;grid-row:auto;grid-column:auto;border:0}.brand-link{display:flex;gap:10px;align-items:center}.brand-glyph{display:grid;place-items:center;width:36px;height:36px;background:var(--ink);color:var(--paper);font:700 24px/1 var(--serif)}.brand-name{font-size:14px}.brand-name small{display:block;font-size:11px}.rail .quill,.rail .rail-cases,.rail .reading-progress,.rail-footer{display:none!important}.lang{border:1px solid var(--rule);min-height:38px;padding:5px 10px}.workspace{max-width:1500px;margin:auto;padding:clamp(20px,3.2vw,48px) clamp(16px,4vw,64px)}
.index-header{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.5fr);gap:24px;align-items:end;margin:0 0 20px}.index-title{font:400 clamp(48px,6.7vw,112px)/.86 var(--serif);letter-spacing:-.075em}.index-title span{display:inline}.index-title .between-word{display:inline;color:var(--red);font-size:1em;font-style:italic}.index-title .between-word:before{content:' '}.index-intro{border-left:2px solid var(--red);padding-left:12px}.index-intro strong{font:700 15px/1.3 var(--sans)}.index-intro p{font-size:12px;color:var(--muted)}.identity{display:none}.kicker,.folio-line{font-weight:700;color:var(--red);letter-spacing:.06em}.atelier{display:flex;flex-direction:column;gap:0;border:0;padding:0}.stage{display:flex;flex-direction:column;gap:0;width:100%;color:var(--ink);border:1px solid var(--ink)}.stage-kicker{order:0;padding:8px 12px;border-bottom:1px solid var(--ink);color:var(--muted)}.stage-heading{order:1;padding:9px 14px;align-items:center}.stage-title{font:400 clamp(26px,3vw,47px)/1 var(--serif);letter-spacing:-.05em}.stage-summary{order:4;font-size:14px;padding:10px 14px;max-width:none}.stage-metric,.stage-caption,.stage-open{display:none!important}.gap-spread{order:2;display:grid;grid-template-columns:minmax(0,var(--left,1fr)) 40px minmax(0,var(--right,1fr));min-height:0;height:clamp(255px,42vh,480px);background:#382f29;color:#fffdf9;position:relative}.gap-pane{min-width:0;display:flex;flex-direction:column;overflow:hidden;margin:0;position:relative}.gap-pane:first-child{background:#e8dfcf;color:#382f29}.gap-label{display:flex;justify-content:space-between;gap:6px;align-items:center;min-height:32px;padding:6px 12px;font:700 11px/1.3 var(--mono);border-bottom:1px solid currentColor;letter-spacing:.025em}.gap-visual{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;overflow:hidden;padding:12px;position:relative}.gap-visual img{width:100%;height:100%;object-fit:contain;min-height:0}.gap-visual .gap-text{font:400 clamp(24px,5.5vw,85px)/.98 var(--serif);letter-spacing:-.055em;max-width:95%;overflow-wrap:anywhere;text-align:center}.gap-visual small{display:block;font:12px/1.4 var(--mono);letter-spacing:0;margin-top:10px}.gap-spread .stage-art{height:100%;width:100%;border:0;background:transparent;min-height:0}.gap-spread .stage-art img{padding:0;object-fit:contain;background:transparent}.gap-spread .stage-diagram{display:none!important}.gap-action{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:10px 12px;min-height:44px;border-top:1px solid currentColor;text-decoration:none;font:700 11px/1.3 var(--mono);text-transform:uppercase}.gap-action:hover,.gap-action:focus-visible{background:var(--red);color:white}.gap-action:active{box-shadow:inset 0 0 0 3px currentColor}.gap-seam{position:relative;display:grid;place-items:center;align-content:center;gap:8px;border:0;border-inline:1px solid #382f29;background:#80634e;color:#fffdf9;touch-action:none;cursor:ew-resize;user-select:none;z-index:1}.gap-seam b{font:400 28px/1 var(--serif)}.gap-seam span{font:13px var(--mono);writing-mode:vertical-rl;letter-spacing:.1em}.gap-seam[data-dragging=true],.gap-seam:hover{background:#654b39}.gap-controls{order:3;display:flex;align-items:center;gap:12px;padding:7px 12px;background:var(--light);border-bottom:1px solid var(--rule);font:10px/1.3 var(--mono)}.gap-controls label{font-weight:700}.gap-controls input{flex:1;min-width:30px;accent-color:var(--red);height:28px}.gap-controls output{font-variant-numeric:tabular-nums;white-space:nowrap}.gap-controls button{background:none;border:1px solid var(--rule);min-height:32px;padding:0 8px;font:inherit}.gap-controls button:hover,.gap-controls button:focus-visible{border-color:var(--red);color:var(--red)}.constellation{order:2;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));width:100%;gap:0;border:1px solid var(--ink);border-top:0}.connection,.connection[data-id]{display:flex;flex-direction:column;gap:5px;padding:12px 10px;min-height:98px;border:0;border-right:1px solid var(--rule);position:relative}.connection:last-child{border-right:0}.connection[data-id] .tile-title{font:400 clamp(14px,1.6vw,23px)/1.12 var(--serif);padding-right:8px;min-width:0}.connection[data-id] .tile-top{font-size:10px}.connection[data-id] .tile-relationship{display:none}.connection[data-displayed=true]{background:var(--ink)!important;color:var(--paper)!important;border-color:var(--ink)}.connection[data-displayed=true] .tile-title,.connection[data-displayed=true] .tile-top,.connection[data-displayed=true] .tile-arrow{color:var(--paper)}.connection .tile-arrow{right:8px;top:8px;font-size:16px}.connection[data-id]:hover:not([data-displayed=true]),.connection[data-id]:focus-visible:not([data-displayed=true]){background:var(--light);color:var(--red)}.index-note{margin-top:8px}.index-note .connection-reading{display:none}.personal-bridge{margin-top:20px}.gap-tabs{order:1;display:flex;gap:4px;align-items:center}.gap-tabs button{min-width:38px;min-height:36px;border:1px solid var(--rule);background:transparent;font:700 11px var(--mono)}.gap-tabs button[aria-pressed=true]{background:var(--ink);color:var(--paper);border-color:var(--ink)}.gap-tabs button:hover,.gap-tabs button:focus-visible{outline:2px solid var(--red);outline-offset:-2px}
.case-workspace .work-route,.folio-line,.case-bottom{border-color:var(--ink)}.case-head h3,.headline h2,.section-heading h2,.personal-record h3,.contact h2{color:var(--ink)}.case-relation{display:grid;grid-template-columns:minmax(0,1fr) 36px minmax(0,1fr);gap:0;border:1px solid var(--ink);padding:0;background:var(--ink);color:var(--paper);margin-block:12px}.case-relation span{padding:12px;min-width:0;overflow-wrap:anywhere;white-space:normal}.case-relation span:first-child{background:var(--light);color:var(--ink)}.case-relation span:last-child{text-align:right;color:var(--paper)}.case-relation i{display:grid;place-items:center;width:100%;height:100%;min-height:36px;background:var(--red);color:white;position:static}.case-relation i:before{content:'間';font:18px/1 var(--serif);position:static;background:none;width:auto;height:auto;border:0}.case-relation i:after{display:none}.case-detail{border-left:3px solid var(--red)}.case-photo img{background:var(--night)}.evidence-signal>div button{background:var(--light);color:var(--ink)}.evidence-signal>div button[aria-pressed=true],.metric-button[aria-pressed=true]{background:var(--red);color:#fff}.related-link:before{border-color:var(--red)}.comparison[data-view=overlay] .cut{background:var(--red)}.cut-knob{background:var(--red);color:#fff}.note[aria-pressed=true]{background:#e7d6c7}.personal-link:hover,.personal-link:focus-visible{background:var(--ink);color:var(--paper)}.stamp,.stamps span{color:var(--red)}
@media(max-width:760px){html{scroll-padding-top:108px}.rail{grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;padding:5px 12px}.rail-nav{grid-column:1/-1;grid-row:2;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px}.rail-nav a{min-height:38px;font-size:9px;white-space:normal}.rail-bottom{grid-row:1;grid-column:2}.brand-name small{display:inline;margin-left:5px}.brand-glyph{width:29px;height:29px;font-size:21px}.workspace{padding:16px 12px}.index-header{display:block;margin-bottom:12px}.index-title{font-size:clamp(43px,10vw,70px);line-height:.93;letter-spacing:-.06em}.index-intro{margin-top:9px;padding-left:9px}.index-intro p{font-size:11px;line-height:1.3}.stage-heading{padding:8px;flex-wrap:wrap;gap:6px}.stage-title{font-size:27px}.gap-tabs button{min-width:33px;min-height:32px}.gap-spread{height:clamp(202px,30vh,285px);grid-template-columns:minmax(0,var(--left,1fr)) 30px minmax(0,var(--right,1fr))}.gap-seam b{font-size:23px}.gap-seam span{font-size:9px}.gap-label{padding:6px;font-size:9px;min-height:38px;overflow-wrap:anywhere}.gap-label span:last-child{display:none}.gap-visual{padding:4px}.gap-visual .gap-text{font-size:clamp(17px,6vw,34px);letter-spacing:-.04em}.gap-visual small{font-size:9px}.gap-action{padding:6px;font-size:9px;overflow-wrap:anywhere}.gap-controls{gap:5px;padding:4px 6px;font-size:9px}.gap-controls label{max-width:62px}.gap-controls button{padding:0 4px}.stage-summary{font-size:12px;padding:8px}.constellation{grid-template-columns:repeat(2,minmax(0,1fr))}.connection,.connection[data-id]{min-height:60px;padding:7px;border-bottom:1px solid var(--rule)}.connection[data-id] .tile-title{font-size:15px}.connection:last-child{grid-column:1/-1;border-bottom:0}.case-relation{grid-template-columns:minmax(0,1fr) 30px minmax(0,1fr)}.case-relation span{padding:7px;font-size:10px}.gap-tabs{gap:3px}}
@media(prefers-reduced-motion:reduce){.gap-spread,.gap-pane,.gap-seam,.gap-action{transition:none!important;animation:none!important}}
html[lang=zh-Hant] .index-title{font-size:clamp(43px,6vw,95px);line-height:1.04;letter-spacing:-.06em}html[lang=zh-Hant] .index-title .between-word{font-style:normal} 

.brand-glyph{background:#382f29!important;color:#faf8f5!important;visibility:visible!important;opacity:1!important}.brand-glyph::before,.brand-glyph::after{display:none!important}.brand-link .brand-glyph{font-size:25px!important;line-height:1!important}.index-header{grid-template-columns:minmax(0,1fr) minmax(0,.3fr);margin-bottom:12px}.index-title{font-size:clamp(48px,7.6vw,122px)}.index-title .between-word{color:#80634e}.stage{border:0}.stage-kicker{border-top:1px solid var(--ink);padding-inline:0}.stage-heading{padding:8px 0 12px}.stage-title{font-size:clamp(30px,3.4vw,56px)}.gap-spread{height:clamp(310px,49vh,560px);grid-template-columns:minmax(0,1fr) var(--gap,60px) minmax(0,1fr);border:1px solid var(--ink)}.gap-label{font-size:12px;min-height:36px}.gap-visual{padding:0}.gap-pane:first-child{background:#382f29;color:#faf8f5}.gap-pane:last-child{background:#382f29;color:#faf8f5}.gap-pane:first-child .gap-visual{background:#e8dfcf;color:#382f29}.gap-pane:last-child .gap-visual{background:#382f29}.gap-visual img,.gap-spread .stage-art img{object-fit:contain}.gap-pane:first-child .gap-visual img{object-fit:contain}.gap-action{min-height:44px}.gap-seam{border:0;display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow:hidden;gap:0;cursor:ew-resize;padding:0;position:relative}.gap-seam .gap-handle{position:absolute;inset:0 auto 0 0;width:60px;background:#80634e;color:#fffdf9;border:0;border-right:1px solid #f4efe54f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:ew-resize;touch-action:none;z-index:2}.gap-seam .gap-handle:focus-visible{outline:3px solid white;outline-offset:-5px}.gap-seam .gap-handle b{font:400 44px/1 var(--serif)}.gap-seam .gap-handle span{writing-mode:vertical-rl;font:700 10px/1 var(--mono);letter-spacing:.12em}.gap-seam .decision-note{position:absolute;inset:0 0 0 60px;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:clamp(10px,2vw,26px);background:#80634e;color:#fffdf9;overflow:auto}.decision-note[hidden]{display:none!important}.decision-note small{font:700 10px/1.3 var(--mono);letter-spacing:.05em}.decision-note strong{font:400 clamp(22px,2.5vw,42px)/1.03 var(--serif);letter-spacing:-.04em}.decision-note p{font:13px/1.4 var(--sans)}.decision-note a{color:inherit;font:700 11px/1.3 var(--mono);text-underline-offset:4px;min-height:36px;display:flex;align-items:center}.decision-note a:hover,.decision-note a:focus-visible{outline:1px solid white}.gap-controls{display:none!important}.stage-summary{padding:12px 0;min-height:48px}.constellation{grid-template-columns:repeat(5,minmax(0,1fr));border-top:1px solid var(--ink)}.connection[data-id]{grid-area:auto!important;min-height:90px}.connection[data-id] .tile-title{padding-right:12px}.connection[data-id] .tile-relationship{display:none!important}.gap-tabs button{font-size:11px}.gap-tabs{display:flex;gap:3px}.index-note,.personal-bridge{margin-top:16px}.headline h2 span+span:before{content:' '}.case-relation i{min-height:40px}.stage[data-case=space] .gap-visual,.stage[data-case=research] .gap-visual{background:#e8dfcf;color:#382f29}.stage[data-case=space] .gap-pane:last-child .gap-visual,.stage[data-case=research] .gap-pane:last-child .gap-visual{background:#382f29;color:#faf8f5}
@media(max-width:760px){.index-header{margin-bottom:8px}.index-title{font-size:clamp(41px,11vw,70px);line-height:.9}.index-intro p{display:none}.index-intro{margin-top:10px}.stage-heading{padding:5px 0 8px;flex-wrap:nowrap;gap:3px}.stage-title{font-size:25px}.gap-tabs button{min-width:28px;min-height:34px}.gap-spread{height:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--gap,44px) auto}.gap-pane{height:auto}.gap-label{min-height:26px;font-size:10px}.gap-visual{height:clamp(116px,18vh,175px);flex:none}.gap-action{min-height:34px;font-size:10px}.gap-seam{cursor:ns-resize}.gap-seam .gap-handle{inset:0 0 auto;width:100%;height:44px;flex-direction:row;cursor:ns-resize;border-right:0;border-bottom:1px solid #f4efe54f}.gap-seam .gap-handle b{font-size:27px}.gap-seam .gap-handle span{writing-mode:horizontal-tb}.gap-seam .decision-note{inset:44px 0 0;padding:10px 14px;gap:6px;justify-content:flex-start}.decision-note strong{font-size:23px}.decision-note p{font-size:12px}.decision-note a{min-height:32px}.stage-summary{padding:8px 0;min-height:0}.connection[data-id]{min-height:56px}.constellation{grid-template-columns:repeat(2,minmax(0,1fr))}.connection:last-child{grid-column:1/-1!important}.gap-visual .gap-text{font-size:clamp(26px,8vw,40px)}}
@media(max-width:360px){.stage-heading{flex-wrap:wrap}.index-title{font-size:40px}.gap-tabs button{min-width:32px}.rail-nav a{font-size:9px}}

.gap-seam .gap-handle{inset:0 0 0 auto}.gap-seam .decision-note{inset:0 60px 0 0}.gap-seam .gap-handle:active{background:#654b39}.gap-seam[data-dragging=true] button{background:#654b39;cursor:grabbing}.gap-pane .gap-text[hidden],.gap-spread .stage-art[hidden]{display:none!important}.gap-tabs{flex-wrap:wrap}.gap-tabs button{min-width:44px;min-height:44px;padding:0 8px}.case-relation{position:relative}.case-relation:has(.case-gap-button){grid-template-columns:minmax(0,1fr) 52px minmax(0,1fr)}.case-relation .case-gap-button{background:var(--red);color:#fff;border:0;width:100%;height:100%;min-height:44px;font:17px/1 var(--serif);cursor:pointer}.case-gap-button:hover,.case-gap-button:focus-visible{background:#654b39;outline:2px solid currentColor;outline-offset:-3px}.case-gap-button[aria-expanded=true]{background:#654b39}.case-gap-note{margin-top:-12px;margin-bottom:16px;background:var(--red);color:#fff;padding:14px 18px;border:1px solid var(--ink);display:grid;gap:7px}.case-gap-note[hidden]{display:none!important}.case-gap-note strong{font:400 clamp(24px,3vw,42px)/1 var(--serif);letter-spacing:-.035em}.case-gap-note p{font:14px/1.5 var(--sans);max-width:68ch}.case-gap-note a{font:700 11px var(--mono);width:max-content;max-width:100%;min-height:36px;display:flex;align-items:center}.margin-mark{color:var(--red);font:22px/1 var(--serif)}.gap-spread .gap-pane{min-height:0}.gap-label span:first-child{overflow-wrap:anywhere}.gap-action span{overflow-wrap:anywhere}.gap-tabs button:active{transform:translateY(1px)}
@media(max-width:760px){.gap-seam .gap-handle{inset:auto 0 0;height:44px}.gap-seam .decision-note{inset:0 0 44px}.gap-tabs button{min-width:44px;min-height:44px;padding:0 4px;font-size:10px}.gap-action{min-height:44px}.gap-label{min-height:28px}.index-intro p{display:block;font-size:11px;line-height:1.2}.index-title{font-size:clamp(39px,10vw,65px)}.stage-heading{flex-wrap:wrap}.stage-title{font-size:24px}.gap-tabs{gap:2px}.gap-spread{border:1px solid var(--ink)}}

/* One gate, two evidence fields and the decision that connects them. */
body[data-route=work],body[data-route=work] .index-workspace{background:#382f29;color:var(--paper)}
body[data-route=work] .rail,body[data-route^=case-] .rail{background:#382f29;color:var(--paper);border-color:#847263}body[data-route=work] .rail-nav a[aria-current=page]{color:#e6cfb7;box-shadow:inset 0 -2px #e6cfb7}body[data-route=work] .brand-glyph,body[data-route^=case-] .brand-glyph{background:var(--paper)!important;color:var(--ink)!important}body[data-route=work] .lang,body[data-route^=case-] .lang{color:var(--paper)}
#work{max-width:1680px;padding-top:clamp(16px,3vw,40px)}#work .index-header{grid-template-columns:minmax(0,1fr) minmax(135px,.23fr);align-items:end;gap:clamp(12px,2vw,30px);margin-bottom:clamp(12px,2vw,25px)}#work .index-title{font-size:clamp(48px,7.1vw,116px);line-height:.88;color:var(--paper)}#work .between-word,#work .kicker{color:#e6cfb7}#work .index-intro{border-color:#e6cfb7}#work .index-intro p{color:#d0c5b5}#work .stage{color:var(--paper)}#work .stage-kicker{color:#d0c5b5;border-color:#847263}#work .stage-title,#work .stage-summary{color:var(--paper)}#work .index-note{color:var(--paper)}#work .index-note p{color:#d0c5b5}
.gap-spread{isolation:isolate;height:clamp(320px,46vh,540px);grid-template-columns:minmax(0,1fr) var(--gap,76px) minmax(0,1fr);border:0;box-shadow:0 0 0 1px #bcb09d;gap:0;overflow:hidden}.gap-pane:first-child,.gap-pane:last-of-type{background:#382f29;color:var(--paper);border-top:7px solid #ddcfc0}.gap-pane:first-child{border-left:7px solid #ddcfc0}.gap-pane:last-of-type{border-right:7px solid #ddcfc0}.gap-label{border-bottom:1px solid #8c8173;letter-spacing:.07em}.gap-visual{background:#40352d!important}.gap-visual img{position:relative;object-fit:contain;width:100%;height:100%;min-height:0}.gap-visual .gap-text{color:var(--paper)}.gap-action{border-top:1px solid #8c8173;background:#382f29}.gap-seam{background:#80634e;border-block:7px solid #80634e;overflow:hidden}.gap-handle{width:76px!important;border-left:1px solid #f4efe54f!important;border-right:0!important}.gap-handle b{font-size:48px!important}.gap-handle span{font-size:10px!important}.gap-seam .decision-note{inset:0 76px 0 0;padding:clamp(10px,1.6vw,24px);gap:9px;justify-content:center}.decision-note strong{font-size:clamp(24px,2.5vw,39px)}.decision-note p{font-size:13px}.trace-options{display:flex;flex-wrap:wrap;gap:4px}.trace-options button{position:static;min-height:44px;min-width:44px;padding:5px 7px;border:1px solid #f4efe58c;background:transparent;color:#fffdf9;font:700 10px/1.1 var(--mono)}.trace-options button[aria-pressed=true]{background:#fffdf9;color:#80634e}.trace-options button:hover,.trace-options button:focus-visible{outline:2px solid #fffdf9;outline-offset:1px}.evidence-threads{position:absolute;inset:0;width:100%;height:100%;z-index:3;pointer-events:none;overflow:visible}.evidence-threads path{stroke:#e5c9ae;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}.source-mark{position:absolute;z-index:2;pointer-events:none;outline:3px solid #e3c6aa;box-shadow:0 0 0 1px #574031 inset;background:#a72c1d15}.source-hotspot{position:absolute;z-index:4;transform:translate(-50%,-50%);min-width:44px;min-height:44px;border:1px solid #fffdf9;border-radius:50%;background:#80634e;color:#fffdf9;font:700 12px var(--mono);box-shadow:0 0 0 3px #20211f55;cursor:pointer}.source-hotspot:hover,.source-hotspot:focus-visible{background:#fffdf9;color:#80634e;outline:2px solid #80634e;outline-offset:2px}.evidence-nodes{position:absolute;inset:10px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;z-index:5}.evidence-nodes[data-overlay=true]{inset:auto 6px 6px;flex-direction:row;gap:5px}.evidence-nodes button{min-height:44px;min-width:44px;padding:8px 14px;border:1px solid #cbbfae;background:#252622;color:#faf8f5;font:400 clamp(19px,3vw,42px)/1.1 var(--serif);max-width:100%;overflow-wrap:anywhere}.evidence-nodes[data-overlay=true] button{font:700 11px/1.2 var(--mono);flex:1}.evidence-nodes button[aria-pressed=true]{background:#80634e;border-color:#e5c9ae}.evidence-nodes button:hover,.evidence-nodes button:focus-visible{outline:2px solid #e5c9ae;outline-offset:2px}.spread-metric{display:grid;gap:10px;padding:14px 20px 55px;width:min(100%,460px);color:#faf8f5}.spread-metric strong{font:400 clamp(32px,5.6vw,74px)/1 var(--serif)}.spread-metric>div{display:grid;grid-template-columns:45px 1fr;align-items:center;gap:5px;font:12px var(--mono)}.spread-metric i{display:block;width:var(--bar-width);height:8px;background:#e6cfb7;transition:width .25s}.spread-metric small{font:10px/1.2 var(--mono);color:#d0c5b5}.evidence-nodes[hidden],.spread-metric[hidden],.trace-options[hidden],.source-hotspot[hidden],.source-mark[hidden],.gap-visual img[hidden],.gap-visual .gap-text[hidden]{display:none!important}.gap-visual .stage-art{position:absolute;inset:0}.gap-visual .stage-art img{height:100%;width:100%;object-fit:contain}.gap-visual .gap-text{position:relative;z-index:1}.stage-summary{font-size:14px;line-height:1.35}.stage[data-context=case] .stage-heading,.stage[data-context=case] .stage-kicker,.stage[data-context=case] .stage-summary{display:none}.stage[data-context=case]{margin:0;gap:0}.stage[data-context=case] .gap-spread{height:clamp(290px,43vh,470px)}.case-relation[hidden]{display:none!important}
.constellation.gap-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:auto;gap:1px;align-items:stretch;background:#847263;border:1px solid #847263}.case-choice{display:grid;grid-template-rows:1fr auto;min-width:0;background:#272824;color:var(--paper)}.case-choice .connection[data-id]{background:transparent!important;color:var(--paper)!important;min-height:90px;border:0;padding:10px;justify-content:start}.case-choice:has(.case-preview[aria-pressed=true]){background:#80634e}.case-choice .connection[data-id] .tile-title,.case-choice .connection[data-id] .tile-top,.case-choice .connection[data-id] .tile-arrow{color:var(--paper)}.case-choice .connection[data-id]:hover,.case-choice .connection[data-id]:focus-visible{box-shadow:inset 0 0 0 2px #e6cfb7}.case-choice .tile-relationship{display:grid!important;grid-template-columns:minmax(0,1fr) 12px minmax(0,1fr);font:9px/1.2 var(--mono);margin-top:auto}.case-choice .case-preview{width:100%;min-height:44px;border:0;border-top:1px solid #847263;background:transparent;color:var(--paper);font:700 10px var(--mono);text-align:left;padding-left:10px}.case-choice .case-preview[aria-pressed=true]{background:#faf8f5;color:#80634e}.case-choice .case-preview:hover,.case-choice .case-preview:focus-visible{outline:2px solid #e6cfb7;outline-offset:-2px}.index-note,.personal-bridge{color:var(--paper)}#work .personal-bridge a{color:var(--paper)}#work .personal-bridge a:hover{color:#e6cfb7}
@media(prefers-reduced-motion:reduce){.spread-metric i{transition:none}}
::view-transition-group(evidence-spread){animation-duration:.36s;animation-timing-function:cubic-bezier(.2,.75,.2,1)}
@media(max-width:760px){#work{padding:12px}#work .index-header{display:block;margin-bottom:10px}#work .index-title{font-size:clamp(39px,10vw,64px)}#work .index-intro{margin-top:7px}#work .index-intro p{font-size:11px}.stage-heading{padding:6px 0}.gap-spread,.stage[data-context=case] .gap-spread{height:auto;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto var(--gap,44px);gap:0}.gap-pane:first-child{grid-area:1/1;border-left:4px solid #ddcfc0;border-top:4px solid #ddcfc0}.gap-pane:last-of-type{grid-area:1/2;border-right:4px solid #ddcfc0;border-top:4px solid #ddcfc0}.gap-pane:last-of-type .gap-visual{background:#40352d!important}.gap-visual{height:clamp(96px,19vh,180px);flex:none}.gap-label{min-height:38px;font-size:9px}.gap-action{min-height:44px;font-size:9px}.gap-seam{grid-area:2/1/3/3;border:0;min-height:0}.gap-handle{width:100%!important;height:44px!important;border:0!important;border-top:1px solid #f4efe54f!important;justify-content:center}.gap-handle b{font-size:26px!important}.gap-handle span{font-size:10px!important}.gap-seam .decision-note{inset:0 0 44px;padding:10px 12px;gap:7px;justify-content:start}.decision-note strong{font-size:24px}.decision-note p{font-size:12px}.trace-options button{font-size:10px}.gap-visual .gap-text{font-size:clamp(18px,5.6vw,35px)}.gap-visual small{font-size:9px}.evidence-nodes{inset:5px;gap:4px}.evidence-nodes button{font-size:16px;padding:5px 8px}.evidence-nodes[data-overlay=true] button{font-size:9px;padding:4px}.spread-metric{padding:5px 8px 42px;gap:4px}.spread-metric strong{font-size:26px}.spread-metric>div{grid-template-columns:30px 1fr;font-size:9px}.spread-metric i{height:4px}.spread-metric small{font-size:8px}.source-hotspot{min-width:28px;min-height:28px;font-size:9px;padding:2px}.constellation.gap-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}.case-choice:last-child{grid-column:1/-1}.case-choice .connection[data-id]{min-height:72px}.case-choice .tile-relationship{font-size:8px}.stage-summary{font-size:12px}}
@media(max-height:480px) and (min-width:761px){.gap-spread,.stage[data-context=case] .gap-spread{height:310px}.decision-note{justify-content:flex-start!important}}

.decision-note>small:first-child::after{content:attr(data-scroll-hint);float:right;color:#f1dfcc;font:700 9px/1.2 var(--mono);letter-spacing:0}
/* Portrait is a vertical evidence gate, not a miniature desktop spread. The red
   handle belongs to the moving lower edge; both sources keep their own identity. */
.evidence-enlarge{display:none!important}.evidence-viewer{padding:0;border:1px solid #ddcfc0;background:#382f29;color:#faf8f5;width:min(96vw,850px);max-width:none;max-height:94dvh;overflow:auto}.evidence-viewer::backdrop{background:#111c}.evidence-viewer:not([open]){display:none}.viewer-head,.viewer-tools{display:flex;align-items:center;gap:6px;padding:6px 10px}.viewer-head{justify-content:space-between;border-bottom:1px solid #847263}.viewer-head strong{font:700 12px/1.25 var(--mono);max-width:75%}.evidence-viewer button{touch-action:manipulation;color:#faf8f5;background:#382f29;border:1px solid #a89b89;min-width:44px;min-height:44px;font:700 11px/1.2 var(--mono)}.evidence-viewer button:focus-visible,.evidence-viewer button:active{outline:2px solid #e6cfb7;outline-offset:-2px}.evidence-viewer button:disabled{opacity:.45;cursor:default}.viewer-viewport{position:relative;height:min(56dvh,560px);overflow:hidden;touch-action:none;user-select:none;background:#40352d;cursor:grab}.viewer-viewport[data-panning=true]{cursor:grabbing}.viewer-image{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;max-height:none;pointer-events:none;user-select:none}.viewer-mark{position:absolute;pointer-events:none;outline:2px solid #e6cfb7;box-shadow:0 0 0 1px #382f29}.viewer-mark[hidden]{display:none}.viewer-hotspot{position:absolute;border-radius:50%;background:#80634e!important;transform:translate(-50%,-50%);z-index:2}.viewer-tools{flex-wrap:wrap;border-top:1px solid #847263}.viewer-tools output{font:700 12px var(--mono);min-width:45px;text-align:center}.viewer-help{padding:0 10px 10px;font:11px/1.4 var(--sans);color:#d0c5b5}.viewer-traces{display:flex;gap:4px;flex-wrap:wrap;padding:0 10px 10px}.viewer-traces button[aria-pressed=true]{background:#80634e;border-color:#e6cfb7}.viewer-traces[hidden]{display:none!important}
@media(max-width:760px){
 #work .index-header{margin-bottom:6px}#work .index-intro{margin-top:5px}#work .index-intro p{line-height:1.25}#work .index-title{font-size:clamp(36px,9.5vw,64px)}.stage-heading{padding:4px 0 6px}.stage-title{font-size:23px}.stage-kicker{padding:5px 0}
 .gap-spread,.stage[data-context=case] .gap-spread{height:auto;grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--gap,44px) auto;overflow:hidden}
 .gap-pane:first-child{grid-area:1/1;border:4px solid #ddcfc0;border-bottom:0}.gap-pane:last-of-type{grid-area:3/1;border:4px solid #ddcfc0;border-top:0}.gap-pane{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:44px auto;align-items:stretch;min-height:0}
 .gap-label{grid-area:1/1;min-height:44px;font-size:10px;padding:5px 8px;border-bottom:1px solid #847263}.gap-action{grid-area:1/2;min-height:44px;max-width:138px;border-top:0;border-bottom:1px solid #847263;border-left:1px solid #847263;padding:5px 8px;font-size:9px;white-space:normal}.gap-action span{max-width:110px}.gap-visual{grid-area:2/1/3/3;height:clamp(106px,13svh,148px);min-height:0;flex:none;overflow:hidden}.gap-seam{grid-area:2/1;border:0}.gap-handle{inset:auto 0 0!important;height:44px!important}.gap-seam .decision-note{inset:0 0 44px;padding:7px 10px;gap:5px;overflow:auto;overscroll-behavior-y:auto;scrollbar-width:thin;scrollbar-color:#e6cfb7 #80634e}.decision-note strong{font-size:22px;line-height:1.05}.decision-note p{font-size:12px;line-height:1.3}.decision-note a{min-height:44px}.trace-options{gap:3px}.trace-options button{min-height:44px}.source-hotspot{min-width:44px;min-height:44px;font-size:10px}.evidence-enlarge:not([hidden]){display:flex!important;position:absolute;right:3px;bottom:3px;z-index:7;align-items:center;justify-content:center;min-height:44px;min-width:44px;border:1px solid #ddcfc0;background:#382f29;color:#faf8f5;font:700 10px/1 var(--mono);padding:5px 7px}.evidence-enlarge:active,.evidence-enlarge:focus-visible{background:#80634e;outline:2px solid #e6cfb7;outline-offset:-3px}.gap-pane:has(.evidence-enlarge:not([hidden])) .evidence-nodes[data-overlay=true]{right:64px}.evidence-nodes{flex-direction:row;flex-wrap:wrap;align-content:center}.evidence-nodes button{max-width:48%;font-size:16px}.spread-metric{padding:5px 8px 46px;gap:3px}.spread-metric strong{font-size:26px}.spread-metric>div{grid-template-columns:30px 1fr}.spread-metric small{font-size:9px}.evidence-viewer{width:calc(100vw - 16px);max-height:calc(100dvh - 16px)}
}
@media(max-width:360px){#work .index-title{font-size:28px;letter-spacing:-.06em}#work{padding-top:9px}#work .index-intro p{font-size:10px;line-height:1.15}#work .index-intro strong{font-size:13px}.rail-nav a{font-size:8px;letter-spacing:0;padding-inline:2px;overflow-wrap:normal;word-break:normal}.gap-label{font-size:9px}.gap-action{max-width:116px}.gap-visual{height:94px}.decision-note strong{font-size:20px}.decision-note:focus-visible{outline:2px solid #e6cfb7;outline-offset:-3px}}
/* Portrait and short landscape are distinct evidence compositions. */
@media(max-width:760px){
#work .index-header{margin-bottom:9px}#work .index-title{font-size:clamp(30px,9.7vw,62px);line-height:.94}.gap-visual{height:clamp(112px,16svh,175px)}.gap-seam{background:#faf8f5;color:#382f29}.gap-seam .decision-note{background:#faf8f5;color:#382f29;padding:10px 12px;gap:6px;overflow:hidden;border-left:4px solid #80634e;justify-content:flex-start}.decision-note>*{flex-shrink:0}.decision-note small{color:#80634e}.decision-note strong{font-size:clamp(21px,5.8vw,30px)}.decision-note p{font-size:12px;line-height:1.4}.decision-note a{color:#80634e;min-height:44px}.trace-options button{border-color:#80634e;color:#80634e;background:transparent}.trace-options button[aria-pressed=true]{background:#80634e;color:#fffdf9}.trace-options button:focus-visible{outline-color:#80634e}.gap-handle{background:#80634e!important}.source-hotspot{background:transparent;border:0;box-shadow:none;color:#fffdf9;display:grid;place-items:center;font-size:0}.source-hotspot::before{content:attr(data-number);display:grid;place-items:center;width:21px;height:21px;background:#80634e;border:1px solid #fffdf9;border-radius:50%;box-shadow:0 0 0 2px #20211f55;font:700 9px var(--mono)}.source-hotspot:hover,.source-hotspot:focus-visible{background:transparent;color:inherit}.source-hotspot:hover::before,.source-hotspot:focus-visible::before{background:#fffdf9;color:#80634e}.decision-note>small:first-child::after{color:#80634e}
}
@media(max-width:360px){#work .index-title{font-size:29px}.gap-visual{height:112px}.gap-seam .decision-note{padding:8px 10px}.gap-action{max-width:115px}}
@media(min-width:761px) and (max-height:500px){
.rail{padding:4px 16px;gap:10px}.rail-nav{gap:clamp(6px,2vw,20px)}.rail-nav a{min-height:44px;font-size:10px}.rail-bottom .lang{min-height:44px}.workspace,#work{padding:10px 16px}#work .index-header{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,240px);gap:12px;align-items:center;margin-bottom:8px}#work .index-title{font-size:clamp(28px,4.8vw,48px);line-height:1}#work .index-intro{padding-left:8px;margin:0}#work .index-intro strong{font-size:12px}#work .index-intro p{font-size:10px;line-height:1.25}#work .kicker{font-size:9px}.stage-kicker{padding:3px 0}.stage-heading{padding:4px 0 6px}.stage-title{font-size:26px}.gap-spread,.stage[data-context=case] .gap-spread{height:300px}.gap-label{font-size:10px;min-height:36px;padding:5px 7px}.gap-action{font-size:10px;padding:5px 7px}.gap-seam .decision-note{padding:8px;gap:6px}.decision-note strong{font-size:24px}.decision-note p{font-size:12px}.decision-note>*{flex-shrink:0}.evidence-enlarge:not([hidden]){display:flex!important;position:absolute;right:4px;bottom:4px;z-index:7;align-items:center;justify-content:center;min-height:44px;min-width:44px;border:1px solid #ddcfc0;background:#382f29;color:#faf8f5;font:700 10px/1 var(--mono);padding:5px 7px}.evidence-enlarge:active,.evidence-enlarge:focus-visible{background:#80634e;outline:2px solid #e6cfb7;outline-offset:-3px}.gap-pane:has(.evidence-enlarge:not([hidden])) .evidence-nodes[data-overlay=true]{right:64px}.evidence-viewer{width:calc(100vw - 16px);max-height:calc(100dvh - 16px)}.viewer-viewport{height:calc(100dvh - 150px);min-height:120px}.viewer-head,.viewer-tools{padding:3px 8px}.viewer-help{display:none}
}

@media (max-width:760px), (max-height:500px){.source-hotspot,.evidence-viewer .viewer-hotspot{background:transparent!important;border:0;box-shadow:none;display:grid;place-items:center;font-size:0;min-width:44px;min-height:44px;padding:0}.source-hotspot::before,.evidence-viewer .viewer-hotspot::before{content:attr(data-number);display:grid;place-items:center;width:21px;height:21px;background:#80634e;border:1px solid #fffdf9;border-radius:50%;box-shadow:0 0 0 2px #20211f55;font:700 9px var(--mono);color:#fffdf9}.source-hotspot:hover::before,.source-hotspot:focus-visible::before,.evidence-viewer .viewer-hotspot:focus-visible::before{background:#fffdf9;color:#80634e}.source-hotspot[hidden],.evidence-viewer .viewer-hotspot[hidden]{display:none!important}}
@media(min-width:761px) and (max-height:500px){.evidence-viewer[open]{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;height:calc(100dvh - 16px);overflow:hidden}.viewer-head,.viewer-viewport{grid-column:1/-1}.viewer-viewport{height:auto;min-height:0}.viewer-tools{grid-column:1;grid-row:3;align-content:center}.viewer-traces{grid-column:2;grid-row:3;align-items:center;justify-content:flex-end;padding:3px 8px;border-top:1px solid #847263}.evidence-viewer .viewer-help{display:none}}
@media(any-pointer:coarse){.evidence-enlarge:not([hidden]){display:flex!important;position:absolute;right:4px;bottom:4px;z-index:7;align-items:center;justify-content:center;min-height:44px;min-width:44px;border:1px solid #ddcfc0;background:#382f29;color:#faf8f5;font:700 10px/1 var(--mono);padding:5px 7px}.gap-pane:has(.evidence-enlarge:not([hidden])) .evidence-nodes[data-overlay=true]{right:64px}}

@media(max-width:760px){#work .mobile-introduction{font:13px/1.45 var(--sans);color:var(--paper);margin:0;padding:12px 0 16px;border-top:1px solid #847263;order:1}#work .index-header .kicker{font-size:10px}#work .index-intro{margin-top:6px}}
@media(max-width:360px){#work .index-header .kicker{display:none}#work .index-title{font-size:31px}.gap-pane .gap-visual{height:112px}}

/* The title is the first layer of the same evidence opening. */
#work .index-header{margin-bottom:0}
#work .stage-kicker{order:3;border-top:0;margin-top:10px}
#work .stage-heading{order:4;padding-block:7px 2px}
#work .stage-summary{order:5;padding-top:3px}
#work .gap-spread{order:2}
#work .gap-pane{border-top-width:0}
#work .gap-seam{border-top-width:0}
#work .gap-spread{box-shadow:none;border-bottom:1px solid #8c8173}
#work .index-title .between-word:before{content:none}
@media(min-width:761px){
#work .index-header{display:grid;grid-template-columns:minmax(0,1fr) var(--composition-gap,76px) minmax(0,1fr);grid-template-rows:auto auto;gap:0;align-items:stretch;border-top:1px solid #847263}
#work .index-header>div:first-child{display:contents}
#work .index-header .kicker{grid-column:1/-1;padding:7px 0;border-bottom:1px solid #847263}
#work #hero-title{grid-column:1/3;grid-row:2;display:grid;grid-template-columns:minmax(0,1fr) var(--composition-gap,76px);grid-template-rows:1fr 1fr;align-items:center;font:400 clamp(32px,4.8vw,76px)/.92 var(--serif);letter-spacing:-.065em;margin:0;min-width:0}
#work #hero-title>span:not(.between-word){display:block;grid-column:1;padding:4px 12px 4px 0;overflow-wrap:normal}
#work #hero-title>span:first-child{align-self:end}
#work #hero-title>span:nth-child(2){align-self:start}
#work #hero-title .between-word{grid-column:2;grid-row:1/3;align-self:stretch;display:grid;place-items:center;text-align:center;min-width:0;background:#80634e;color:#fffdf9;font-size:clamp(15px,calc(var(--composition-gap,76px)*.175),72px);letter-spacing:-.06em;padding:6px 0}
#work .index-intro{grid-column:3;grid-row:2;align-self:stretch;border:0;display:flex;flex-direction:column;justify-content:center;padding:12px 0 12px clamp(12px,2vw,28px);margin:0}
#work .index-intro strong{font-size:clamp(13px,1.4vw,19px)}
#work .index-intro p{max-width:33ch}
#work .gap-spread{height:clamp(320px,49svh,560px)}
#work .case-choice .connection[data-id]{min-height:74px}
html[lang=zh-Hant] #work #hero-title{font-size:clamp(30px,4vw,68px)}
}
@media(min-width:761px) and (max-height:500px){
#work .index-header .kicker{padding:2px 0}
#work #hero-title{font-size:clamp(24px,3.2vw,38px)}
#work #hero-title .between-word{font-size:clamp(15px,calc(var(--composition-gap,76px)*.14),43px)}
#work .index-intro{padding-block:3px}
#work .gap-spread{height:290px}
}
@media(max-width:760px){
#work .index-header{margin-bottom:0;padding:0 0 8px}
#work #hero-title{display:block;font-size:clamp(32px,9.8vw,66px);line-height:.99}
#work #hero-title .between-word{display:inline;color:#fffdf9;background:#80634e;padding:0 .1em;font-style:italic}
#work #hero-title .between-word:before{content:none}
#work .index-intro{margin-top:7px}
#work .gap-pane .gap-visual{height:clamp(110px,19svh,180px)}
#work .stage-kicker{margin-top:9px}
#work .gap-handle{justify-content:space-between;padding-inline:13px}
#work .gap-handle span{flex:1;text-align:left;white-space:normal}
#work .gap-handle .handle-hint{font-size:10px;writing-mode:horizontal-tb;flex:none}
#work .gap-seam .decision-note{border-left:4px solid #80634e}
}
@media(max-width:360px){#work #hero-title{font-size:30px}#work .gap-pane .gap-visual{height:110px}}
/* Documented relations, rather than interchangeable cards. */
.gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button{width:84%;max-width:none;border-radius:0;text-align:left;border-left:4px solid #e6cfb7}
.gap-spread[data-kind=research] [data-evidence-node="1"]{width:68%!important}
.gap-spread[data-kind=research] [data-evidence-node="2"]{width:49%!important}
.gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button{width:78%;max-width:none;text-align:left;border-left:5px solid #cbbfae}
.gap-spread[data-kind=physical] [data-evidence-node="1"]{border-radius:16px}
.gap-spread[data-kind=physical] [data-evidence-node="2"]{border-radius:0;border-width:3px}
.evidence-threads .relation-edge{stroke:#a69c8e;stroke-width:1.5;opacity:.75}
.evidence-threads .relation-edge[data-active=true]{stroke:#e5c9ae;stroke-width:3;opacity:1}
.gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]),.gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]){justify-content:space-evenly}
@media(max-width:760px){
.gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]),.gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]){flex-direction:column;flex-wrap:nowrap;gap:3px}
.gap-spread[data-kind=research] .evidence-nodes button,.gap-spread[data-kind=space] .evidence-nodes button{min-height:44px;padding:4px 8px;font-size:15px}
}
.source-archive{border-block:1px solid var(--rule);padding:0;min-width:0}
.source-archive>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:8px 0;font:700 12px/1.4 var(--mono);color:var(--red)}
.source-archive>summary::-webkit-details-marker{display:none}
.source-archive>summary:after{content:'+';font:24px var(--serif)}
.source-archive[open]>summary:after{content:'−'}
.source-archive>summary:hover,.source-archive>summary:focus-visible{background:var(--light);outline:2px solid var(--red);outline-offset:2px}


/* V10: The Invisible Work. Evidence occupies the foreground; the opening is
   the decision, not a border around another component. */
body[data-route=work],body[data-route=work] .index-workspace{background:#40352d}
body[data-route=work] .rail{background:#40352d}
#work{max-width:1900px;padding-inline:clamp(16px,2.45vw,48px);padding-top:clamp(10px,1.6vw,24px)}
#work .index-header,#work .index-header .kicker{border:0}
#work .index-header .kicker{padding:4px 0 10px;letter-spacing:.12em}
#work .index-intro{border:0}
#work .gap-pane:first-child,#work .gap-pane:last-of-type{border:0}
#work .gap-spread{border:0;box-shadow:none}
#work .gap-visual{padding:0;background:#121310!important}
#work .gap-label,#work .gap-action{padding-inline:9px;border-color:#5a574f}
#work .gap-label{color:#e7dbca}
#work .gap-action{background:#40352d;color:#faf8f5}
#work .gap-action:hover,#work .gap-action:focus-visible{background:var(--red)}
#work .stage-kicker{border:0;margin-top:8px;padding:3px 0}
#work .stage-heading{padding-top:0}
#work .stage-summary{padding-bottom:6px}
#work .constellation.gap-tabs{gap:0;background:transparent;border:0;border-top:1px solid #71695e;border-bottom:1px solid #71695e}
#work .case-choice{border-right:1px solid #71695e;background:transparent}
#work .case-choice:last-child{border-right:0}
#work .case-choice:has(.case-preview[aria-pressed=true]){background:var(--red)}
#work .case-choice .case-preview{border-top:0;padding-top:2px}
#work .case-choice .case-preview[aria-pressed=true]{color:#fff;background:#654b39}
#work .case-choice .connection[data-id]{min-height:65px}
#work .case-choice .tile-title{font-size:clamp(17px,1.65vw,26px)}
#work .case-choice .tile-top{opacity:.85}
#work .case-choice .tile-arrow{font-size:16px}
@media(min-width:761px) and (min-height:501px){
 #work #hero-title{font-size:clamp(36px,5.65vw,94px);line-height:.88}
 #work #hero-title .between-word{font-size:clamp(14px,calc(var(--composition-gap,76px)*.175),76px)}
 #work .gap-spread{height:clamp(310px,46svh,515px)}
 #work .index-intro strong{font-size:clamp(16px,1.8vw,25px);line-height:1.15}
 #work .index-intro p{font-size:13px}
 #work .source-hotspot{min-width:44px;min-height:44px;border:0;background:transparent;box-shadow:none;font-size:0;display:grid;place-items:center}
 #work .source-hotspot::before{content:attr(data-number);display:grid;place-items:center;width:30px;height:30px;border:1px solid #fffdf9;border-radius:50%;background:var(--red);color:#fffdf9;font:700 11px var(--mono);box-shadow:0 0 0 3px #20211f55}
 #work .source-hotspot:hover::before,#work .source-hotspot:focus-visible::before{background:#fffdf9;color:var(--red)}
}
@media(min-width:761px) and (max-width:1050px) and (min-height:501px){
 #work #hero-title{font-size:clamp(32px,4.7vw,54px)}
}
@media(min-width:761px){
 .stage[data-context=case] .gap-spread{grid-template-columns:minmax(0,var(--case-left,1fr)) var(--gap,76px) minmax(0,var(--case-right,1fr))}
 .stage[data-context=case] .gap-spread[data-kind=urmart]{--case-left:1.18fr;--case-right:.82fr}
 .stage[data-context=case] .gap-spread[data-kind=space]{--case-left:1.16fr;--case-right:.84fr}
 .stage[data-context=case] .gap-spread[data-kind=physical]{--case-left:.90fr;--case-right:1.10fr}
 .stage[data-context=case] .gap-spread[data-kind=research]{--case-left:.82fr;--case-right:1.18fr}
}
.gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button{border-left:0;border-bottom:2px solid #cbbfae;background:#2a2b27}
.gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button[aria-pressed=true]{background:var(--red);border-color:#e6cfb7}
.gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button{border-radius:0;box-shadow:inset 0 -3px #cbbfae38}
.gap-spread[data-kind=physical] .evidence-nodes button[data-evidence-node="2"]{border-style:double;border-width:4px}
.gap-spread[data-kind=urmart] .spread-metric strong{font-variant-numeric:tabular-nums;letter-spacing:-.06em}
.gap-spread[data-kind=urmart] .spread-metric i{height:clamp(5px,1vw,13px)}
.gap-handle:focus-visible{outline:2px solid #fffdf9;outline-offset:-4px}
.workspace button:not(:disabled):active{box-shadow:inset 0 0 0 2px currentColor}
.workspace :is(a[href],button,input,summary):focus-visible,.rail :is(a[href],button):focus-visible{outline:2px solid #a98569;outline-offset:3px}
#work :is(a[href],button,summary):focus-visible,.gap-spread :is(a[href],button):focus-visible{outline-color:#e9d2bc;outline-offset:-2px}
.principle-trace{margin:20px 0 12px;border-block:1px solid var(--rule);color:var(--ink);min-width:0}
#work .principle-trace{color:var(--paper);border-color:#71695e}
.principle-trace>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;font:700 11px/1.3 var(--mono);cursor:pointer;list-style:none}
.principle-trace>summary::-webkit-details-marker{display:none}
.principle-trace>summary:after{content:'+';font:23px var(--serif);color:var(--red)}
#work .principle-trace>summary:after{color:#e6cfb7}
.principle-trace[open]>summary:after{content:'−'}
.principle-trace>summary:hover{color:var(--red)}
#work .principle-trace>summary:hover{color:#e6cfb7}
.principle-trace .principle-choices{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 14px}
.principle-choices button{background:transparent;color:inherit;border:1px solid currentColor;font:700 11px/1.25 var(--mono);padding:8px 12px;min-height:44px;max-width:100%}
.principle-choices button[aria-pressed=true]{background:var(--red);color:#fff;border-color:var(--red)}
.principle-choices button:hover{outline:2px solid var(--red);outline-offset:-2px}
.principle-trace .principle-origin{font:400 clamp(20px,2.5vw,36px)/1.15 var(--serif);letter-spacing:-.02em;max-width:40ch;margin:0 0 10px}
.principle-trace .principle-caveat{font:11px/1.4 var(--mono);color:var(--muted);margin:0 0 14px}
#work .principle-trace .principle-caveat{color:#c8c0b2}
.principle-destinations{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0;margin-bottom:14px}
.principle-destinations a{display:flex;flex-direction:column;gap:4px;padding:10px 14px;border-top:1px solid var(--rule);border-left:3px solid var(--red);text-decoration:none;min-height:70px;color:inherit}
#work .principle-destinations a{border-top-color:#71695e;border-left-color:#e6cfb7}
.principle-destinations a strong{font:700 14px/1.25 var(--sans)}
.principle-destinations a small{font:12px/1.4 var(--sans)}
.principle-destinations a:hover,.principle-destinations a:focus-visible{background:var(--light);color:var(--ink)}
#work .principle-destinations a:hover,#work .principle-destinations a:focus-visible{background:#2f302a;color:var(--paper)}
#duck-constraints[data-alternative=true]>div:first-child{box-shadow:inset 0 0 0 2px var(--red)}
#duck-constraints[data-alternative=true]>div:not(:first-child){border-color:var(--rule)}
#district-status{overflow-wrap:anywhere}
#stamps{position:relative;display:block;min-height:220px;cursor:crosshair;isolation:isolate;background-color:#eee5db;background-image:linear-gradient(90deg,transparent calc(100% - 1px),#b4aa982d 0),linear-gradient(transparent calc(100% - 1px),#b4aa982d 0);background-size:25% 50%}
#stamps span{position:absolute;left:var(--stamp-x);top:var(--stamp-y);width:min(65px,22%);height:auto;aspect-ratio:1;transform:translate(-50%,-50%) rotate(var(--r));animation:stamp-imprint .24s ease-out both;background:#a72c1d08;box-shadow:inset 0 0 0 1px #a72c1d40}
#stamps em{position:absolute;left:10px;bottom:6px;font-size:12px;pointer-events:none}
#stamps::after{content:'';display:none;position:absolute;left:var(--slot-x,12.5%);top:var(--slot-y,25%);width:min(68px,23%);aspect-ratio:1;border:1px dashed var(--red);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none}
#stamps:focus-visible::after,#stamps[data-preview=true]::after{display:block}
#stamps[data-occupied=true]::after{border-style:solid;border-color:var(--ink)}
@keyframes stamp-imprint{0%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1.22);opacity:.45}100%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1);opacity:1}}
.stamp-instruction{font:12px/1.4 var(--sans);color:var(--muted);margin:4px 0}
@media(max-width:760px){
 #work{padding:10px 12px}
 #work #hero-title{font-size:clamp(34px,11.4vw,68px);line-height:.91;letter-spacing:-.065em}
 #work .index-header{padding-bottom:6px}
 #work .gap-pane .gap-visual{height:clamp(119px,19svh,180px)}
 #work .gap-label,#work .gap-action{padding-inline:7px}
 #work .constellation.gap-tabs{grid-template-columns:repeat(2,minmax(0,1fr))}
 #work .case-choice{border-bottom:1px solid #71695e}
 #work .case-choice:nth-child(even){border-right:0}
 #work .case-choice:last-child{border-bottom:0}
 #work .case-choice .connection[data-id]{min-height:55px}
 .principle-destinations{grid-template-columns:1fr}
 .principle-trace .principle-origin{font-size:22px}
}
@media(max-width:360px){#work #hero-title{font-size:32px}#work .gap-pane .gap-visual{height:110px}}
@media(prefers-reduced-motion:reduce){#stamps span{animation:none}}


/* Self-audit: the optional trace follows the exhibition, never cuts its seam. */
#work .principle-trace{order:3;align-self:stretch;width:100%;margin-top:14px}
#work .index-header .kicker{padding-bottom:6px}
#work .gap-spread{border-bottom:0}
#work .index-title .between-word{min-width:0}
.principle-source{align-self:start;width:max-content;max-width:100%;min-height:44px;margin:0 0 12px;padding:5px 0;border:0;border-bottom:1px solid currentColor;background:transparent;color:var(--red);font:700 11px/1.3 var(--mono);text-align:left}
#work .principle-source{color:#e6cfb7}
.principle-source:hover,.principle-source:focus-visible{background:var(--light);color:var(--ink)}
#work .principle-source:hover,#work .principle-source:focus-visible{background:#2f302a;color:var(--paper)}
.principle-source[hidden],.decision-principle[hidden]{display:none!important}
.decision-principle{width:max-content;max-width:100%;min-height:38px;padding:0;border:0;border-bottom:1px solid currentColor;background:transparent;color:inherit;text-align:left;font:700 10px/1.2 var(--mono)}
.decision-principle:hover,.decision-principle:focus-visible{color:inherit;text-decoration:underline}
.evidence-threads .relation-edge[data-relation=reported]{stroke-dasharray:5 4}
.gap-spread[data-kind=research] .evidence-nodes button[data-evidence-node="0"]{background:#faf8f5;color:#382f29;box-shadow:3px 3px 0 #8c8173,6px 6px 0 #514d45;border:1px solid #cbbfae}
.gap-spread[data-kind=research] .evidence-nodes button[data-evidence-node="0"][aria-pressed=true]{background:var(--red);color:#fff;box-shadow:3px 3px 0 #e6cfb7,6px 6px 0 #514d45}
.gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button{border-left:3px solid #cbbfae}
@media(max-width:760px){#work #hero-title .between-word{margin-inline-start:.11em}#work .principle-trace{margin-top:8px}.decision-principle{min-height:44px}}
@media(max-height:500px) and (min-width:761px){.decision-note{overflow:auto}}


/* The word turns with its opening instead of shrinking to an unreadable label. */
#work .between-lettering{font:inherit}
@media(min-width:761px) and (min-height:501px){
 #work #hero-title .between-word{font-size:clamp(23px,calc(var(--composition-gap,76px)*.175),76px);overflow:hidden}
 #work .between-lettering{display:block;white-space:nowrap;transform:rotate(var(--title-turn,-90deg));transform-origin:center}
}
@media(min-width:1051px) and (min-height:501px){#work #hero-title .between-word{font-size:clamp(32px,calc(var(--composition-gap,76px)*.175),76px)}}

/* The word itself opens: a typographic gate composed with the original evidence. */
#work{--poster-paper:#faf8f5;--poster-ink:#382f29;--poster-red:#80634e;max-width:none;padding:0 clamp(12px,2.5vw,42px) 40px}
#work .index-header{background:var(--poster-paper);color:var(--poster-ink);margin:0;position:relative}
#work .index-header .kicker{color:var(--poster-ink);font-size:11px;letter-spacing:.12em}
#work .index-intro strong{color:var(--poster-ink)}
#work .index-intro p{color:var(--poster-ink)}
#work #hero-title{color:var(--poster-ink)}
#work .gap-label{background:#40352d;color:#faf8f5;border-color:#4d4a43}
#work .gap-visual{background:#40352d!important}
#work .stage-title{font-size:clamp(27px,3.4vw,49px)}
#work .stage-summary{font-size:13px;line-height:1.35}
#work .stage-kicker{font-size:10px;margin-top:10px}
#work .case-choice .connection[data-id]{min-height:52px}
#work .gap-handle{border-left:0!important}
#work .gap-handle b{font-size:49px!important}
#work .gap-handle:hover{background:#654b39!important}
#work .gap-handle span{letter-spacing:.06em}
#work .gap-pane .gap-action{min-height:44px}
#work .poster-half{display:none}
@media(min-width:761px){
 #work .index-header{grid-template-columns:minmax(0,1fr) var(--composition-gap,76px) minmax(0,1fr);grid-template-rows:45px auto minmax(0,1fr);gap:0;border:0;padding:0;min-height:0}
 #work .index-header .kicker{grid-column:1;grid-row:1;align-self:center;padding:0 18px;white-space:nowrap;font-size:clamp(8px,.8vw,12px)}
 #work #hero-title{display:contents}
 #work #hero-title>span:not(.between-word){grid-column:1;grid-row:2;align-self:start;padding:3px 0 0 18px;display:inline;font:400 clamp(21px,3.1vw,44px)/1 var(--serif);letter-spacing:-.045em;white-space:nowrap}
 #work #hero-title>span:nth-child(2){transform:translateX(0);grid-row:2;align-self:start;margin-top:1.0em}
 #work #hero-title .between-word{grid-column:2;grid-row:1/4;position:relative;width:100%;height:100%;min-height:0;overflow:visible;background:var(--poster-red);padding:0;margin:0;font-size:inherit}
 #work .between-lettering{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;transform:none}
 #work .index-header .poster-half{display:flex;align-items:flex-end;position:relative;grid-row:3;z-index:1;font:800 clamp(54px,calc((100vw - var(--composition-gap,76px) - 90px)*.127),177px)/.79 Arial,Helvetica,sans-serif;letter-spacing:-.092em;white-space:nowrap;min-width:0;overflow:hidden;padding-bottom:13px}
 #work .poster-left{grid-column:1;justify-content:flex-end;padding-right:13px}
 #work .poster-right{grid-column:3;justify-content:flex-start;padding-left:12px}
 #work .index-intro{grid-column:3;grid-row:1/3;align-self:start;justify-content:flex-start;margin:0;padding:16px 18px 0;min-height:0}
 #work .index-intro strong{font:700 clamp(13px,1.3vw,19px)/1.1 var(--sans)}
 #work .index-intro p{font:12px/1.4 var(--sans);max-width:34ch;margin-top:8px}
 #work .gap-spread{height:clamp(280px,46svh,540px)}
 #work .gap-pane .gap-visual img{object-fit:contain}
 #work .gap-pane .gap-visual{background:#362d26!important}
 #work .stage-kicker{order:3}
 #work .stage-heading{order:4}
 #work .stage-summary{order:5}
 #work .stage .gap-spread{order:2}
 #work .case-choice .connection[data-id]{padding-block:9px}
 html[lang=zh-Hant] #work .index-header .poster-half{font-family:var(--serif);font-weight:800;letter-spacing:-.05em;line-height:.85;font-size:clamp(70px,calc((100vw - var(--composition-gap,76px))* .13),180px)}
 html[lang=zh-Hant] #work #hero-title>span:nth-child(2){margin-top:1.12em}
}
@media(min-width:761px) and (max-width:1050px){#work .index-intro p{font-size:10px}#work .index-header .poster-half{font-size:clamp(42px,calc((100vw - var(--composition-gap,76px) - 50px)*.12),120px)}}
@media(min-width:761px) and (max-height:500px){#work .index-header{grid-template-rows:30px auto 1fr}#work .index-header .poster-half{font-size:clamp(45px,calc((100vw - var(--composition-gap,76px) - 50px)*.085),100px);padding-bottom:6px}#work #hero-title>span:not(.between-word){font-size:17px}#work .index-intro{padding:5px 12px 0}#work .index-intro p{display:none}#work .gap-spread{height:245px}#work .index-header .kicker{font-size:8px}}
@media(max-width:760px){
 #work{padding:0 9px 28px}
 #work .index-header{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;margin:0;padding:9px 10px 8px;gap:0}
 #work .index-header>div:first-child{display:contents}
 #work .index-header .kicker{display:block;grid-column:1/-1;grid-row:1;font-size:8px;padding:0 0 8px}
 #work #hero-title{grid-column:1/-1;grid-row:2;display:block;font:400 19px/1.12 var(--serif);letter-spacing:-.035em}
 #work #hero-title>span:not(.between-word){display:inline;padding:0;margin:0}
 #work #hero-title>span:nth-child(2){padding-left:.15em}
 #work #hero-title .between-word{display:block;position:relative;width:100%;padding:6px 0 0;margin:0;line-height:.8;font:800 clamp(41px,15.25vw,102px)/.82 Arial,Helvetica,sans-serif;letter-spacing:-.09em;background:none;color:var(--poster-ink);text-align:left}
 #work .between-lettering{display:block;font:inherit;transform:none}
 #work .index-intro{grid-column:1/-1;grid-row:3;margin:7px 0 0;padding:0;border:0}
 #work .index-intro strong{font-size:10px;font-weight:700}
 #work .gap-pane .gap-visual{height:clamp(112px,19svh,180px)}
 #work .gap-label{font-size:9px;min-height:24px}
 #work .gap-pane .gap-action{min-height:40px}
 #work .gap-spread{box-shadow:none}
 #work .stage-kicker{order:3;margin-top:5px}
 #work .stage-heading{order:4}
 #work .stage-summary{order:5}
 #work .stage .gap-spread{order:2}
 html[lang=zh-Hant] #work #hero-title .between-word{font-family:var(--serif);font-size:clamp(42px,16vw,92px);letter-spacing:-.07em;line-height:.95}
}
/* Reveal the actual decision in the upper continuation of the opening. */
.poster-decision,.poster-mobile-half,.poster-half{display:none}
#work .poster-grip{border:0;background:transparent;color:var(--poster-ink);cursor:ew-resize;touch-action:none;user-select:none;appearance:none;text-align:start}
#work .poster-grip:hover,#work .poster-grip:focus-visible,#work .poster-grip[data-dragging=true]{color:var(--poster-red)}
#work .poster-grip:focus-visible{outline:3px solid var(--poster-red);outline-offset:-4px}
@media(max-width:760px){#work .gap-pane .poster-grip{cursor:ns-resize}}
#work .gap-seam .decision-note{overscroll-behavior:contain}
#work .index-header:focus-within .between-word{box-shadow:inset 0 0 0 1px #f4efe555}
@media(min-width:761px){
 #work .index-header .kicker{white-space:normal;line-height:1.25;padding-inline:14px;max-width:100%;overflow-wrap:anywhere}
 #work .index-header{grid-template-rows:42px minmax(50px,1fr) auto;height:clamp(190px,28svh,298px)}
 #work .index-header .poster-half{font-size:clamp(52px,calc((100vw - var(--composition-gap,76px) - 90px)*.127),177px);padding-bottom:13px}
 #work .poster-decision{display:flex;flex-direction:column;justify-content:flex-end;gap:9px;position:absolute;inset:0 0 0 0;padding:16px clamp(10px,1.6vw,24px) 18px;color:#fffdf9;opacity:var(--poster-reveal,0);overflow:hidden;text-align:left;pointer-events:none}
 #work .poster-decision small{font:700 10px/1.3 var(--mono);letter-spacing:.08em}
 #work .poster-decision strong{font:400 clamp(23px,3.1vw,45px)/1.02 var(--serif);letter-spacing:-.045em;overflow-wrap:anywhere}
 #work .gap-spread{height:clamp(280px,43svh,530px)}
 #work .decision-note{justify-content:flex-start;padding-top:18px!important}
 #work .decision-note>small:first-child,#work .decision-note>strong{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 #work .index-header[data-open=false] .poster-decision{visibility:hidden}
}
@media(min-width:761px) and (max-width:1050px){#work .index-header{height:clamp(165px,21svh,205px)}#work .index-header .poster-half{font-size:clamp(40px,calc((100vw - var(--composition-gap,76px) - 50px)*.12),120px)}#work .poster-decision strong{font-size:clamp(22px,3vw,29px)}#work .index-header .kicker{font-size:9px}}
@media(min-width:761px) and (max-height:500px){#work .index-header{height:115px;grid-template-rows:24px 38px 1fr}#work .index-header .poster-half{font-size:clamp(35px,calc((100vw - var(--composition-gap,76px) - 50px)*.085),75px);padding-bottom:5px}#work .poster-decision{padding:7px 9px}#work .poster-decision strong{font-size:20px}#work .poster-decision small{font-size:8px}#work .gap-spread{height:245px}#work .decision-note{padding-top:8px!important}}
@media(max-width:760px){
 #work .index-header{padding:10px 12px 8px;background:#faf8f5}
 #work #hero-title{font-size:clamp(22px,6vw,36px)}
 #work #hero-title .between-word{position:absolute;width:1px;height:1px;padding:0;margin:0;overflow:hidden;clip-path:inset(50%)}
 #work .index-intro{margin:4px 0 0}
 #work .gap-pane{grid-template-columns:clamp(48px,13vw,62px) minmax(0,1fr) auto;grid-template-rows:44px auto}
 #work .gap-label{grid-area:1/2;min-height:44px;padding-inline:6px}
 #work .gap-action{grid-area:1/3;min-height:44px;max-width:105px;padding:4px 5px}
 #work .gap-visual{grid-area:2/2/3/4;height:clamp(131px,20svh,180px)}
 #work .gap-pane .poster-mobile-half{grid-column:1;grid-row:1/3;display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--poster-paper);color:var(--poster-ink);writing-mode:vertical-rl;font:800 clamp(38px,11vw,53px)/.86 Arial,Helvetica,sans-serif;letter-spacing:-.09em;white-space:nowrap}
 #work .gap-pane:first-child .poster-mobile-half{justify-content:flex-end;padding-bottom:8px}
 #work .gap-pane:last-of-type .poster-mobile-half{justify-content:flex-start;padding-top:8px}
 #work .gap-handle b{font-size:34px!important}
 #work .gap-pane .gap-visual{height:clamp(131px,20svh,180px)}
 html[lang=zh-Hant] #work .gap-pane .poster-mobile-half{font:800 44px/1 var(--serif);letter-spacing:-.06em}
}
@media(max-width:360px){#work .gap-pane .gap-visual{height:122px}#work .gap-pane .poster-mobile-half{font-size:37px}#work .gap-label{font-size:8px}#work .gap-action{max-width:88px}}

/* Case identity uses the actual evidence caption, not an interchangeable ornament. */
.stage[data-context=case] .gap-label{font-size:clamp(11px,1.1vw,17px);font-weight:700;letter-spacing:.03em;min-height:44px}
.stage[data-context=case] .gap-spread[data-kind=lair]{--case-left:1.15fr;--case-right:.85fr}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes button{font-family:var(--serif);letter-spacing:-.02em}
.stage[data-context=case] .gap-spread[data-kind=space] .evidence-nodes button{font-family:var(--sans);font-weight:700}
.stage[data-context=case] .gap-spread[data-kind=physical] .evidence-nodes button{border-radius:0}
@media(max-width:760px){.stage[data-context=case] .gap-label{font-size:10px}}


/* One authored opening, from the exhibition into its distinct evidence records. */
.identity-poster{--poster-paper:#faf8f5;--poster-ink:#382f29;--poster-red:#80634e}
#work .index-header .index-intro strong{font-size:clamp(16px,calc((100vw - var(--composition-gap,76px) - 90px)*.03),42px);letter-spacing:-.045em;line-height:1.03;max-width:20ch}
@media(min-width:761px) and (min-height:501px){
 #work .index-header .index-intro{display:contents}
 #work .index-header .index-intro strong{grid-column:1;grid-row:2;align-self:start;padding:4px 18px 0;max-width:100%;font-weight:800}
 #work .index-header .index-intro p{grid-column:3;grid-row:1;margin:8px 14px 0;max-width:100%;font-size:10px;line-height:1.3}
 #work #hero-title>span:not(.between-word){grid-column:3;padding-left:14px;font-size:clamp(17px,2.4vw,34px)}
 #work #hero-title>span:nth-child(2){margin-top:1em}
 #work .index-header .poster-left{padding-left:8px;padding-right:8px}
 #work .index-header .poster-right{padding-left:8px}
 #work .index-header{height:clamp(190px,29svh,310px)}
}
@media(min-width:761px) and (max-width:1050px) and (min-height:501px){#work .index-header .index-intro strong{font-size:clamp(15px,calc((100vw - var(--composition-gap,76px) - 60px)*.032),26px)}#work .index-header .index-intro p{font-size:9px}#work .index-header{height:clamp(183px,23svh,235px)}}
@media(max-width:760px){#work .index-header .index-intro strong{font-size:clamp(18px,5.2vw,27px);font-weight:800;letter-spacing:-.035em}#work .index-header #hero-title{font-size:18px}#work .index-header .kicker{padding-bottom:4px}#work .index-header .index-intro{margin-top:4px}}
/* Case poster is the SAME element as the index poster; only its words and composition change. */
.case:has(.identity-poster){row-gap:0}
.case:has(.identity-poster)>.case-head{padding:0 0 12px;align-items:end}
.case:has(.identity-poster)>.case-head h3{font-size:clamp(28px,4.1vw,62px);line-height:1;max-width:none}
.case:has(.identity-poster)>.stage{margin:0 0 12px}
.case:has(.identity-poster)>.case-body,.case:has(.identity-poster)>.case-detail,.case:has(.identity-poster)>.source-archive{margin-top:clamp(16px,2vw,30px)}
.case .identity-poster{display:grid;position:relative;grid-template-columns:minmax(0,var(--poster-left,1fr)) var(--composition-gap,76px) minmax(0,var(--poster-right,1fr));grid-template-rows:34px auto;gap:0;margin:0;min-width:0;height:clamp(108px,19svh,186px);background:var(--poster-paper);border-top:1px solid #b7aa96;color:var(--poster-ink)}
.case .identity-poster>div:first-child,.case .identity-poster #hero-title{display:contents}
.case .identity-poster .kicker,.case .identity-poster .index-intro,.case .identity-poster #hero-title>span:not(.between-word),.case .identity-poster .between-lettering{display:none}
.case .identity-poster .between-word{grid-area:1/2/3/3;position:relative;display:block;overflow:hidden;min-width:0;background:var(--poster-red);color:#fffdf9}
.case .identity-poster .between-word:before{content:none}
.case .identity-poster .poster-half{display:flex;align-items:flex-end;grid-row:2;position:relative;min-width:0;overflow:hidden;white-space:nowrap;font:800 clamp(28px,calc((100vw - var(--composition-gap,76px) - 160px)*.075),106px)/.86 Arial,Helvetica,sans-serif;letter-spacing:-.07em;padding:0 12px 10px;color:var(--poster-ink)}
.case .identity-poster .poster-left{grid-column:1;justify-content:flex-end}
.case .identity-poster .poster-right{grid-column:3;justify-content:flex-start}
.case .identity-poster .poster-grip{border:0;background:transparent;color:var(--poster-ink)}
.case .identity-poster .poster-grip:is(:hover,:focus-visible,[data-dragging=true]){color:var(--poster-red);outline-color:var(--poster-red)}
.case .identity-poster .poster-decision{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:10px 16px;font:10px/1.2 var(--mono);opacity:var(--poster-reveal,0);pointer-events:none;overflow:hidden}
.case .identity-poster[data-open=false] .poster-decision{visibility:hidden}
.case .identity-poster .poster-decision strong{font:400 clamp(19px,2.4vw,34px)/1.02 var(--serif);letter-spacing:-.035em;overflow-wrap:anywhere}
.case .identity-poster .poster-evidence-label{display:block;align-self:center;padding:0 12px;font:700 10px/1.2 var(--mono);letter-spacing:.06em;color:#5c5143}
.case .identity-poster .poster-evidence-label:first-of-type{grid-column:1;grid-row:1}
.case .identity-poster .poster-evidence-label:last-of-type{grid-column:3;grid-row:1}
#work .poster-evidence-label{display:none}
.case .stage .gap-spread{box-shadow:none}
.case .stage .gap-pane{border:0}
.case .stage .gap-seam{border:0}
.case .stage .gap-label{font-size:11px;min-height:34px;letter-spacing:.08em}
@media(min-width:761px){.case .stage .gap-seam .decision-note>small:first-child,.case .stage .gap-seam .decision-note>strong{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
/* Project-specific evidence treatments. All elements remain the original controls. */
.stage[data-context=case] .gap-spread[data-kind=urmart]{--case-left:1fr;--case-right:1fr;background:#faf8f5}
.stage[data-context=case] .gap-spread[data-kind=urmart] .gap-pane:last-of-type .gap-visual{background:#e9e4d8!important;color:#382f29}
.stage[data-context=case] .gap-spread[data-kind=urmart] .spread-metric{color:#382f29;width:100%;padding-inline:clamp(10px,3vw,44px)}
.stage[data-context=case] .gap-spread[data-kind=urmart] .spread-metric strong{font:800 clamp(30px,6vw,92px)/.95 Arial,Helvetica,sans-serif;letter-spacing:-.075em}
.stage[data-context=case] .gap-spread[data-kind=urmart] .spread-metric i{background:#80634e}
.stage[data-context=case] .gap-spread[data-kind=urmart] .spread-metric small{color:#4c483e}
.stage[data-context=case] .gap-spread[data-kind=urmart] .gap-pane:last-of-type .evidence-nodes button{background:#faf8f5;color:#382f29;border-color:#7f7667}
.stage[data-context=case] .gap-spread[data-kind=urmart] .gap-pane:last-of-type .evidence-nodes button[aria-pressed=true]{background:#80634e;color:#fff}
.stage[data-context=case] .gap-spread[data-kind=space] .gap-visual{background-color:#e9e4d8!important;background-image:linear-gradient(#a79c8c35 1px,transparent 1px),linear-gradient(90deg,#a79c8c35 1px,transparent 1px)!important;background-size:22px 22px!important;color:#382f29}
.stage[data-context=case] .gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]){inset:12px;align-items:stretch;justify-content:center;gap:8px}
.stage[data-context=case] .gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button{width:100%;min-height:60px;max-width:none;text-align:left;background:#faf8f5;color:#382f29;border:1px solid #8a7f6e;border-left:6px solid #665d4d;box-shadow:4px 4px 0 #c8bfad;border-radius:0}
.stage[data-context=case] .gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button[aria-pressed=true]{background:#80634e;color:#fff;border-color:#80634e;box-shadow:4px 4px 0 #654b39}
.stage[data-context=case] .gap-spread[data-kind=space] .relation-edge{stroke:#80634e}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-visual{background:#362d26!important}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes{display:grid;grid-template-rows:minmax(44px,1fr) minmax(44px,1.5fr);justify-items:stretch;align-content:stretch;inset:12px;gap:9px}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes button{max-width:none;width:100%;height:100%;border:1px solid #ddcfc0;box-shadow:inset 0 0 0 5px #40352d;display:grid;place-items:center;background:#272824}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes button[data-evidence-node="2"]{border:4px double #ddcfc0}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes button[aria-pressed=true]{background:#80634e;border-color:#e6cfb7}
.stage[data-context=case] .gap-spread[data-kind=research] .gap-visual{background:#d9d0bf!important;color:#382f29}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]){align-items:flex-start;inset:14px;gap:8px;justify-content:center}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button{background:#faf8f5;color:#382f29;border:1px solid #b7aa96;border-left:5px solid #81735d;box-shadow:3px 4px 0 #b5a991;min-height:60px;padding:12px;width:95%!important;max-width:none}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button[data-evidence-node="1"]{width:86%!important;align-self:center}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button[data-evidence-node="2"]{width:70%!important;align-self:flex-end}
.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button[aria-pressed=true]{background:#80634e;color:#fff;border-color:#80634e;box-shadow:3px 4px 0 #74553f}
.stage[data-context=case] .gap-spread[data-kind=research] .relation-edge{stroke:#80634e}
@media(max-width:760px){
 .case .identity-poster{display:none}
 .case:has(.identity-poster)>.case-head h3{font-size:clamp(27px,8vw,45px)}
 .case:has(.identity-poster)>.case-head{padding-bottom:7px}
 .case .stage .gap-pane{grid-template-columns:clamp(49px,13vw,62px) minmax(0,1fr) auto;grid-template-rows:44px auto}
 .case .stage .gap-label{grid-area:1/2;font-size:9px;min-height:44px;padding-inline:5px}
 .case .stage .gap-action{grid-area:1/3;min-height:44px;max-width:104px;padding:4px 5px}
 .case .stage .gap-visual{grid-area:2/2/3/4;height:clamp(122px,19svh,170px)}
 .case .stage .poster-mobile-half{display:flex;grid-column:1;grid-row:1/3;align-items:center;justify-content:center;overflow:hidden;background:#faf8f5;color:#382f29;writing-mode:vertical-rl;font:800 clamp(26px,8.5vw,44px)/.9 Arial,Helvetica,sans-serif;letter-spacing:-.065em;white-space:nowrap}
 .case .stage .gap-pane:first-child .poster-mobile-half{justify-content:flex-end;padding-bottom:7px}
 .case .stage .gap-pane:last-of-type .poster-mobile-half{justify-content:flex-start;padding-top:7px}
 .case .stage .poster-grip{border:0;cursor:ns-resize;touch-action:none;user-select:none}
 .case .stage .poster-grip:is(:hover,:focus-visible,[data-dragging=true]){color:#80634e;outline-color:#80634e}
 .stage[data-context=case] .gap-spread[data-kind=space] .evidence-nodes:not([data-overlay=true]) button,.stage[data-context=case] .gap-spread[data-kind=research] .evidence-nodes:not([data-overlay=true]) button{min-height:44px;padding:5px 8px}
 .stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes{inset:5px;gap:4px}
 .stage[data-context=case] .gap-spread[data-kind=urmart] .spread-metric strong{font-size:clamp(29px,8vw,47px)}
}
@media(min-width:761px) and (max-height:500px){.case .identity-poster{height:104px;grid-template-rows:25px auto}.case .identity-poster .poster-half{font-size:clamp(28px,5vw,62px)}.case .identity-poster .poster-decision strong{font-size:20px}}
@media(min-width:761px) and (max-width:1050px){.case .identity-poster .poster-half{font-size:clamp(23px,calc((100vw - var(--composition-gap,76px) - 90px)*.07),60px)}.case .identity-poster .poster-decision strong{font-size:22px}}


@media(min-width:761px){
 .case .identity-poster{align-items:stretch;grid-template-rows:34px minmax(0,1fr)}
 .case .identity-poster .between-word{align-self:stretch;height:100%;margin:0;padding:0}
 .case .identity-poster .poster-half{align-self:stretch}
 .case .stage .gap-label{position:absolute;width:1px;height:1px;min-height:0;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 .case .identity-poster .poster-decision strong{font-size:clamp(19px,2.5vw,36px)}
}
@media(min-width:761px) and (max-height:500px){.case .identity-poster{grid-template-rows:24px minmax(0,1fr)}}


@media(min-width:761px){
 .case .identity-poster .poster-decision{justify-content:flex-end;padding:10px clamp(10px,1.6vw,24px) 14px;letter-spacing:normal;font-style:normal;text-align:left}
 .case .identity-poster .poster-decision small{font:700 10px/1.3 var(--mono);letter-spacing:.06em}
 .case .stage .gap-seam .decision-note{justify-content:flex-start;padding-top:12px}
}


/* One snapshot and one mounted surface: its red boundary cannot separate at route changes. */
.evidence-instrument{display:flex;flex-direction:column;min-width:0;width:100%;order:0;gap:0}
::view-transition-old(evidence-spread){animation:none;opacity:0}
::view-transition-new(evidence-spread){animation:none;opacity:1}
:root:has(.evidence-instrument[data-route-shared])::view-transition-new(root){animation:none;opacity:1}
.case:has(.evidence-instrument)>.evidence-instrument{margin-bottom:12px}
.workflow-reference{min-width:0;border-block:1px solid #b7aa96;margin:12px 0;color:var(--ink)}
.workflow-reference summary{cursor:pointer;min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;font:700 11px/1.3 var(--mono);list-style:none}
.workflow-reference summary::-webkit-details-marker{display:none}
.workflow-reference summary::after{content:'+';font-size:20px;color:var(--red)}
.workflow-reference[open] summary::after{content:'−'}
.workflow-reference summary:hover,.workflow-reference summary:focus-visible{color:var(--red);background:#faf8f5}
.workflow-reference .paper-graphic,.workflow-reference .physical-flow{margin:0}
.case[data-file=space] .case-body,.case[data-file=research] .case-body{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr)}
.case[data-file=space] .case-text,.case[data-file=research] .case-text{order:0}
.case[data-file=space] .case-visual,.case[data-file=research] .case-visual{order:1}
@media(max-width:760px){.case[data-file=space] .case-body,.case[data-file=research] .case-body{grid-template-columns:1fr;gap:10px}}

`;
const style=document.createElement('style');style.textContent=css+`
/* V11: Feza's white feather and warm paper. Keep evidence pixels untouched. */
:root{--paper:#faf8f5;--ink:#382f29;--muted:#6e6055;--rule:#d8cabc;--light:#eee5db;--night:#e8ded2;--red:#80634e;--acid:#a98569;--signal:#80634e;--accent:#80634e!important}
body[data-route=work],body[data-route=work] .index-workspace{background:var(--paper);color:var(--ink)}
body[data-route=work] .rail,body[data-route^=case-] .rail{background:var(--paper);color:var(--ink);border-color:var(--rule)}
body[data-route=work] .rail-nav a[aria-current=page],body[data-route^=case-] .rail-nav a[aria-current=page]{color:var(--red);box-shadow:inset 0 -2px var(--red)}
body[data-route=work] .lang,body[data-route^=case-] .lang{color:var(--ink)}
body .rail .brand-glyph{background:#c8ad92!important;color:#fffdf9!important;border:1px solid #a78970;border-radius:50%}
.brand-glyph svg{width:28px;height:28px;overflow:visible}
.brand-glyph .feather-barb{stroke:#fffdf9;stroke-width:1.15;stroke-linecap:round;fill:none;opacity:.52;transition:opacity .2s,stroke-width .2s}
.brand-glyph .feather-barb[data-active=true]{opacity:1;stroke-width:2.1}
.brand-glyph .feather-shaft{stroke:#fffdf9;stroke-width:1.7;stroke-linecap:round;fill:none}
#work .stage,#work .stage-title,#work .stage-summary,#work .principle-trace{color:var(--ink)}
#work .index-note,#work .personal-bridge a,#work .mobile-introduction{color:var(--ink)}
#work .index-note p,#work .index-intro p{color:var(--muted)}
#work .personal-bridge a:hover{color:var(--red)}
#work .stage-kicker,#work .principle-trace .principle-caveat{color:var(--muted);border-color:var(--rule)}
#work .principle-trace>summary:after,#work .principle-trace>summary:hover{color:var(--red)}
.gap-pane:first-child,.gap-pane:last-of-type{background:#fffdf9;color:var(--ink);border-color:var(--rule)}
#work .gap-label,.stage .gap-label{background:#eee5db;color:var(--ink);border-color:var(--rule)}
#work .gap-action,.stage .gap-action{background:#faf8f5;color:var(--ink);border-color:var(--rule)}
#work .gap-action:is(:hover,:focus-visible),.stage .gap-action:is(:hover,:focus-visible){background:var(--red);color:white}
#work .gap-pane .gap-visual,.stage .gap-pane:last-of-type .gap-visual,.stage .gap-pane:first-child .gap-visual{background-color:#fffdf9!important;color:var(--ink)}
.stage .gap-spread{background:#eee5db}
.stage .gap-spread .evidence-nodes button:not([aria-pressed=true]){background:#f4ece2;color:var(--ink);border-color:#aa927c}
.stage .gap-spread .evidence-nodes button[aria-pressed=true]{background:#80634e;color:#fffdf9;border-color:#80634e}
#work .principle-choices button,#work .principle-source,#work .principle-destinations a{color:var(--ink);border-color:var(--rule)}
#work .principle-choices button[aria-pressed=true]{background:var(--red);color:#fffdf9}
#work .case-choice,.case-choice{position:relative}
#work .case-choice[data-connected=true] .connection,.case-choice[data-connected=true] .connection{box-shadow:inset 0 -3px #b99b7e}
.case-choice[data-connected=true] .case-preview:not([aria-pressed=true]){border-color:#80634e;color:#654b39;background:#f4ece2}
.feather-thread{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0;padding:9px 0;border-bottom:1px solid var(--rule);font:11px/1.4 var(--mono);color:var(--muted)}
.feather-thread strong{color:var(--red);font-size:12px}
.feather-thread a{display:inline-flex;align-items:center;min-height:32px;padding:3px 7px;border-bottom:1px solid #b99b7e;text-decoration:none;color:var(--ink)}
.feather-thread a:hover,.feather-thread a:focus-visible{background:var(--light);color:var(--red)}
/* A light continuous paper spine, not an opaque stripe. */
#work #hero-title .between-word,.case .identity-poster .between-word{background:#eee5db!important;color:var(--ink)!important}
@media(max-width:760px){#work #hero-title .between-word{background:none!important}}
#work .poster-decision,.case .poster-decision{color:var(--ink)}
.gap-spread .gap-seam,.gap-spread .gap-seam .decision-note{background:#eee5db!important;color:var(--ink)!important;border-color:#c8ad92!important}
.gap-spread .gap-seam .gap-handle,#work .gap-handle:hover,.gap-spread .gap-handle:active{background:#e4d4c3!important;color:#654b39!important;border-color:#b99b7e!important}
.gap-spread .gap-handle:is(:hover,:focus-visible,[data-dragging=true]),.gap-spread[data-dragging=true] .gap-handle{background:#d8c3ad!important;outline-color:#80634e}
.gap-spread .gap-seam .decision-note a,.gap-spread .decision-principle{color:#654b39!important;border-color:#aa927c!important}
.gap-spread .trace-options button{color:#654b39!important;background:transparent!important;border-color:#aa927c!important}
.gap-spread .trace-options button[aria-pressed=true]{background:#80634e!important;color:#fffdf9!important}
.gap-spread .decision-note>small:first-child::after{color:#654b39}
.gap-handle b{display:grid;place-items:center;flex:none}
.gap-handle .seam-feather{width:38px;height:64px;overflow:visible;display:block}
.seam-feather path{fill:none;stroke:#80634e;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.2}
.seam-feather .feather-shaft{stroke-width:2;stroke:#654b39}
.seam-feather [data-branch]{opacity:.65}
.seam-feather [data-active=true]{opacity:1;stroke-width:2.4;stroke:#654b39}
#work .case-choice .connection:not([data-displayed=true]),#work .case-choice .connection:not([data-displayed=true]) :is(.tile-title,.tile-top,.tile-arrow),#work .case-choice .case-preview:not([aria-pressed=true]){color:var(--ink)!important}
#work .case-choice .connection:not([data-displayed=true]):is(:hover,:focus-visible),#work .case-choice .case-preview:not([aria-pressed=true]):is(:hover,:focus-visible){background:#eee5db!important;color:#654b39!important}
#work .case-choice[data-connected=true]:not(:has(.case-preview[aria-pressed=true])){background:#f4ece2}
#work .case-choice[data-connected=true] .connection:after{display:block;content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:#80634e}
.feather-thread{border-left:2px solid #b99b7e;padding-inline:10px}
#work .feather-thread{order:3}
/* Preview is a reversible relation, distinct from the committed selection. */
.brand-glyph .feather-barb[data-preview-branch=true],.seam-feather [data-preview-branch=true]{opacity:1;stroke-dasharray:2 1;stroke-width:2.2}
#work .case-choice[data-related-preview=true] .connection{outline:1px dashed #80634e;outline-offset:-3px;background:#eee5db!important;color:#382f29!important}
#work .case-choice[data-related-preview=true] .connection :is(.tile-title,.tile-top,.tile-arrow){color:#382f29!important}
.feather-thread [data-related-preview=true],.principle-destinations [data-related-preview=true]{background:#eee5db!important;color:#654b39!important;text-decoration:underline;text-decoration-style:dashed}
@media(max-width:760px){.gap-handle .seam-feather{width:34px;height:34px;transform:rotate(70deg)} }
@media(prefers-reduced-motion:reduce){.brand-glyph .feather-barb{transition:none}}

/* The feather atlas puts the relationship alongside the actual evidence. */
#work .atelier{display:flex;flex-direction:column;gap:0}
#work .evidence-instrument{order:0;min-width:0}
#work .feather-thread{order:1}
#work .constellation.gap-tabs{order:2}
#work .principle-trace{order:3}
.feather-thread{display:grid;gap:9px;align-content:start;min-width:0;border:0;border-block:1px solid var(--rule);padding:14px 0;margin:12px 0;color:var(--ink)}
.feather-thread .atlas-label{font:600 10px/1.3 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--muted)}
.feather-thread .atlas-current{font:400 24px/1.1 var(--serif);color:var(--ink);letter-spacing:-.025em}
.feather-thread .principle-choices{display:flex;flex-wrap:wrap;gap:5px;margin:0}
.feather-thread .principle-choices button{font:600 11px/1.25 var(--sans);text-align:left;border-color:var(--rule);padding:7px 10px;background:transparent;min-height:44px;border-radius:0;color:var(--ink)}
.feather-thread .principle-choices button[aria-pressed=true]{background:#e8ded2!important;color:#382f29!important;border-color:#80634e}
.feather-thread .principle-choices button:is(:hover,:focus-visible){outline-color:#80634e;background:#f1e9df;color:#382f29}
.atlas-branches{position:relative;display:grid;gap:2px;padding-left:28px;min-width:0}
.atlas-branches[hidden]{display:none!important}
.atlas-branches a{position:relative;display:grid;gap:3px;align-items:start;justify-content:start;border:0;border-bottom:1px solid var(--rule);padding:8px 6px;min-height:44px;z-index:1;white-space:normal;line-height:1.3;font-family:var(--sans)}
.atlas-branches a span{font:600 13px/1.2 var(--sans)}
.atlas-branches a small{font:11px/1.35 var(--sans);color:var(--muted)}
.atlas-branches a:is(:hover,:focus-visible){background:#eee5db;color:#382f29}
.atlas-branches svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.atlas-branches path{fill:none;stroke:#b99b7e;stroke-width:1.4;stroke-linecap:round;transition:stroke .15s,stroke-width .15s}
.atlas-branches path[data-preview=true]{stroke:#654b39;stroke-width:2.5;stroke-dasharray:3 2}
.atlas-preview{min-height:2.8em;font:12px/1.4 var(--sans);color:var(--muted);margin:0}
#work .constellation.gap-tabs{border:0;background:transparent}
#work .case-choice{border:0!important;border-top:1px solid var(--rule)!important}
#work .case-choice .connection[data-id]{border:0!important}
#work .case-choice .connection[data-displayed=true],#work .case-choice:has(.case-preview[aria-pressed=true]),#work .case-choice .case-preview[aria-pressed=true]{background:#e8ded2!important;color:var(--ink)!important}
#work .case-choice .connection[data-displayed=true] :is(.tile-title,.tile-top,.tile-arrow){color:var(--ink)!important}
#work .case-choice .case-preview:focus-visible{outline:2px solid #80634e;outline-offset:-2px}
.gap-spread .gap-label{font-family:var(--sans);letter-spacing:.04em}
.stage .gap-spread{box-shadow:none}.gap-pane:first-child,.gap-pane:last-of-type{border-width:1px}.stage{border:0}
.case .identity-poster .poster-half{font-family:Georgia,serif;font-weight:400;letter-spacing:-.05em}
@media(min-width:761px) and (min-height:501px){#work .index-header{height:clamp(190px,26vh,240px);grid-template-rows:45px minmax(64px,1fr) auto}#work .index-header .poster-half{font:400 clamp(48px,calc((100vw - var(--composition-gap,76px) - 90px)*.098),135px)/.93 Georgia,serif;letter-spacing:-.065em;padding-bottom:12px}#work #hero-title>span:not(.between-word){font-size:clamp(18px,2.2vw,32px)}#work .gap-spread{height:clamp(300px,43svh,500px)}}
@media(min-width:1180px) and (min-height:600px){
 #work .atelier{display:grid;grid-template-columns:minmax(0,1fr) clamp(245px,20vw,320px);grid-template-rows:auto 1fr auto;gap:0 24px;align-items:start}
 #work .evidence-instrument{grid-column:1;grid-row:1/3}
 #work .feather-thread{grid-column:2;grid-row:1;margin-top:0;padding-top:12px}
 #work .constellation.gap-tabs{grid-column:2;grid-row:2;display:flex;flex-direction:column}
 #work .principle-trace{grid-column:1/-1;grid-row:3}
 #work .case-choice{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto;align-items:center}
 #work .case-choice .connection[data-id]{min-height:58px;padding:7px 8px;grid-column:1;grid-row:1}
 #work .case-choice .tile-title{font-size:17px;line-height:1.15}
 #work .case-choice .case-preview{min-height:44px;padding:2px 7px;grid-column:2;grid-row:1;align-self:stretch;min-width:56px;max-width:82px}
 #work .feather-thread .principle-choices{display:grid;grid-template-columns:1fr;gap:3px}
 #work .feather-thread .principle-choices button{min-height:44px;padding:6px 10px}
 #work .feather-thread .atlas-preview{min-height:0}
 #work .atlas-branches a{padding:5px 6px}
 #work .case-choice .tile-top{font-size:9px}
 #work .case-choice .tile-top .tile-arrow{font-size:12px}
 #work .index-header{height:clamp(210px,27vh,250px)}
 #work .index-header .poster-half{font-size:clamp(39px,calc((100vw - var(--composition-gap,76px) - 440px)*.104),112px)}
 #work #hero-title>span:not(.between-word){font-size:clamp(18px,2vw,29px)}
 #work .poster-decision strong{font-size:clamp(24px,2.7vw,39px)}
 #work .stage-title{font-size:clamp(27px,3vw,42px)}
}
@media(max-width:760px){.feather-thread{margin:10px 0;padding:10px 0}.feather-thread .atlas-current{font-size:22px}.atlas-preview{min-height:0}.feather-thread .principle-choices button{font-size:12px}.atlas-branches a{min-height:48px}}
/* Preserve the intentional dark VR display, including legible controls and a visible focus edge. */
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes button:not([aria-pressed=true]){background:#272824;color:#fffdf9;border-color:#ddcfc0}
.stage[data-context=case] .gap-spread[data-kind=physical] .gap-pane:last-of-type .evidence-nodes button:is(:hover,:focus-visible){outline:2px solid #fffdf9;outline-offset:-6px}
/* V12: quiet directory; a single, contextual, optional evidence thread. */
#work .constellation.gap-tabs{order:1}
#work .principle-trace{order:2;margin:12px 0 0}
#work .principle-trace>summary,.principle-trace>summary{font:600 13px/1.4 var(--sans);letter-spacing:0;min-height:44px;text-transform:none}
.principle-trace .feather-thread{border:0;margin:0;padding:0 0 12px;gap:12px}
.principle-trace .thread-body{overflow:clip;display:flow-root}
.principle-trace .thread-body[inert]{pointer-events:none}
.principle-trace .principle-origin{font:400 clamp(18px,2vw,27px)/1.25 var(--serif);margin:0;max-width:48ch}
.principle-trace .principle-choices{margin:0;gap:4px}
.principle-trace .principle-source{justify-self:start;margin:0;min-height:44px}
.principle-trace .principle-caveat{margin:0;font:11px/1.4 var(--sans)}
.principle-trace .principle-destinations{display:grid;grid-template-columns:1fr;gap:0;margin:0}
.principle-trace .principle-destinations a{border:0;border-bottom:1px solid var(--rule);min-height:44px;padding:10px 6px;background:transparent!important;color:var(--ink)!important}
.principle-trace .principle-destinations a:is(:hover,:focus-visible){background:var(--light)!important}
.atlas-branches path{transition:none;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--thread-ink,1))}
.atlas-branches path[data-preview=true]{stroke-dasharray:1;stroke-width:2.5}
.evidence-threads path:not(.relation-edge){stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--decision-thread,0));transition:none}
.brand-glyph .feather-barb,.seam-feather [data-branch]{transition:none}
.seam-feather [data-active=true]{opacity:calc(.65 + .35 * var(--decision-ink,0));stroke-width:calc(1.2 + 1.2 * var(--decision-ink,0))}
.brand-glyph .feather-barb[data-active=true]{opacity:calc(.52 + .48 * var(--decision-ink,1));stroke-width:calc(1.15 + .95 * var(--decision-ink,1))}
#work .case-choice .connection[data-id]{min-height:52px}
#work .case-choice .case-preview{font:600 10px/1.25 var(--sans);text-transform:none}
#work .case-choice .tile-title{font-family:var(--serif)}
@media(min-width:1180px) and (min-height:600px){
 #work .atelier{grid-template-rows:auto auto;align-items:start}
 #work .evidence-instrument{grid-column:1;grid-row:1}
 #work .constellation.gap-tabs{grid-column:2;grid-row:1;margin-top:0;padding-top:10px}
 #work .principle-trace{grid-column:1/-1;grid-row:2}
 #work .index-header{height:clamp(185px,23vh,220px)}
 #work .index-header .poster-half{font-size:clamp(38px,calc((100vw - var(--composition-gap,76px) - 440px)*.083),94px)}
}
/* A traversed branch becomes a return path; it is never rendered twice. */
.principle-trace .principle-destinations a.thread-previous{border-left:2px solid var(--red);padding-inline-start:10px}
.principle-trace .principle-destinations a.thread-previous strong{color:var(--red)}
/* Single-column reading puts decision selection before the evidence it changes. */
@media(max-width:1150px){#study .proof{gap:16px}#study .margin-note{border:0;border-bottom:1px solid var(--rule);padding:0 0 12px;gap:8px}#study .margin-note h2{font-size:22px}#study .margin-note p{font-size:13px}#study .note-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;border:0}#study .note{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;min-height:70px;padding:8px;border:1px solid var(--rule)}#study .note .num{font-size:10px}#study .note b{font-size:12px}#study .note span:last-child{min-width:0;overflow-wrap:anywhere}#study .note[aria-pressed=true]{box-shadow:inset 0 -2px var(--red)}#study .note-caption{min-height:0}#study .source{margin:0}}
/* The selected evidence is an inspection anchor at every scale. */
.close-reading-tools{display:flex;align-items:center;flex-wrap:wrap;gap:6px 14px;margin:0 0 12px;font:12px/1.4 var(--sans);color:var(--ink)}
.close-reading-tools label{display:flex;align-items:center;gap:9px;flex:1 1 190px;min-height:44px;min-width:0}
.close-reading-tools input{accent-color:var(--red);flex:1;min-width:60px;height:44px;cursor:ew-resize}
.close-reading-tools output{font:600 12px var(--mono);min-width:4ch;text-align:right}
.close-reading-tools button{font:600 12px/1.4 var(--sans);min-height:44px;padding:6px 10px;border:1px solid var(--rule);background:transparent;color:var(--ink)}
.close-reading-tools button:disabled{opacity:.55;cursor:default}.close-reading-tools button:not(:disabled):is(:hover,:focus-visible){background:var(--light);border-color:var(--red)}
.close-reading-tools button:not(:disabled):active{box-shadow:inset 0 0 0 2px currentColor}
.close-reading-pair svg.close-inspect{cursor:grab;touch-action:none;user-select:none;outline-offset:3px;transition:border-color .12s}
.close-reading-pair svg.close-inspect:is(:hover,:focus-visible){border-color:var(--red)}
.close-reading-pair svg.close-inspect:focus-visible{outline:2px solid var(--red)}
.close-reading-pair[data-dragging=true] svg.close-inspect{cursor:grabbing;border-color:var(--red)}
.close-reading-pair svg.close-inspect .inspection-reticle{pointer-events:none;display:none}.close-reading-pair[data-point=true] .inspection-reticle{display:inline}
.inspection-overview{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none}.inspection-overview[hidden]{display:none!important}.inspection-overview .inspection-window{pointer-events:all;fill:transparent;cursor:grab;touch-action:none}.inspection-overview .inspection-window:is(:hover,:focus-visible){stroke:#fff;stroke-width:3;outline:none;filter:drop-shadow(0 0 1px #382f29)}.inspection-overview .inspection-window:active{cursor:grabbing}
.close-reading-status{min-height:1.45em;margin:0 0 9px;font:11px/1.45 var(--sans);color:var(--muted)}.close-reading-status[data-limited=true]{color:#80513c;font-weight:600}
/* Text-only evidence is a concise workflow, not an empty photographic canvas. */
.case .stage .gap-spread:is([data-kind=space],[data-kind=research]) .gap-visual{height:clamp(150px,20vw,240px)}
.case .stage .gap-spread:is([data-kind=space],[data-kind=research]) .evidence-nodes button{font-size:clamp(18px,2vw,28px)!important;min-height:44px}
.case .stage .gap-spread .relation-edge[data-preview=true]{stroke:#fffdf9;stroke-width:3;opacity:1;filter:drop-shadow(0 0 1px #382f29)}
.case .stage .gap-spread .evidence-nodes button[data-neighbor=true]:not([aria-pressed=true]){outline:2px dashed #80634e;outline-offset:-4px;background:#f5e6d6!important;color:#382f29!important}
.case .stage .gap-spread .evidence-nodes button[data-probe=true]{outline:2px solid #80634e;outline-offset:-3px}
main summary:focus-visible{outline:2px solid var(--red);outline-offset:2px}main summary:active{box-shadow:inset 0 0 0 1px currentColor}
@media(prefers-reduced-motion:reduce){.close-reading-pair svg.close-inspect{transition:none}}
/* Close reading: equal source-pixel scale, not an invented reconstruction. */
.close-reading[hidden]{display:none!important}.close-reading{margin:14px 0 18px;border-block:1px solid var(--rule);color:var(--ink)}
.close-reading>summary{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:44px;cursor:pointer;font:600 13px/1.4 var(--sans);padding:8px 2px;list-style:none}.close-reading>summary::-webkit-details-marker{display:none}.close-reading>summary b{font:400 22px/1 var(--sans);color:var(--red)}.close-reading>summary:is(:hover,:focus-visible){background:var(--light);color:var(--red)}.close-reading-content{padding:10px 0 16px}.close-reading-caption{font:12px/1.45 var(--sans);color:var(--muted);margin:0 0 12px}.close-reading-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:960px;margin:auto}.close-reading-pair figure{min-width:0;margin:0;display:grid;align-content:start;gap:6px}.close-reading-pair figcaption{font:600 11px/1.4 var(--mono);color:var(--muted)}.close-reading-pair svg{display:block;width:100%;height:auto;aspect-ratio:var(--crop-ratio);max-height:440px;background:#e8ded2;overflow:hidden;border:1px solid var(--rule)}.close-reading-pair[data-wide=false]{max-width:660px}.close-reading-pair svg image{pointer-events:none}.close-reading::details-content{overflow:clip;content-visibility:hidden;block-size:0;transition:block-size .28s ease-out,content-visibility .28s allow-discrete;interpolate-size:allow-keywords}.close-reading[open]::details-content{content-visibility:visible;block-size:auto}@media(max-width:760px){.close-reading-pair[data-wide=true]{grid-template-columns:1fr}.close-reading-pair{gap:10px}.close-reading-pair svg{max-height:320px}}@media(prefers-reduced-motion:reduce){.close-reading::details-content{transition:none}}
/* V14: a portfolio index, not a comparison workstation. Each entry is a single link. */
#work{max-width:1440px;padding:clamp(24px,4vw,54px) clamp(20px,5.5vw,80px) 56px;background:#faf8f5}
#work .reading-cover{display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,.6fr);align-items:end;gap:18px 40px;padding:0 0 28px;margin:0 0 24px;border-bottom:1px solid var(--rule)}
#work .reading-cover h1{font:400 clamp(48px,6.2vw,88px)/.98 Georgia,serif;letter-spacing:-.055em;margin:0;color:var(--ink)}
#work .reading-cover .cover-context{font:16px/1.55 var(--sans);color:var(--muted);margin:0;max-width:42ch}
#work .reading-cover .cover-context strong{display:block;font:600 15px/1.3 var(--sans);color:var(--ink);margin-bottom:5px}
#work .atelier{display:block;min-width:0}
#work .constellation.gap-tabs{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);grid-template-rows:repeat(4,minmax(0,auto));gap:0 42px;align-items:stretch;border:0;background:none;margin:0;padding:0;width:100%}
#work .case-choice{display:block;min-width:0;background:transparent!important;border:0!important;border-bottom:1px solid var(--rule)!important;position:relative}
#work .case-choice:first-child{grid-area:1/1/5/2;border:0!important}
#work .case-choice .connection[data-id]{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto auto;align-content:center;justify-content:stretch;gap:6px 12px;min-height:100%;padding:16px 0 16px 8px;background:transparent!important;color:var(--ink)!important;border:0!important;box-shadow:none!important;position:relative;min-width:0}
#work .case-choice .tile-top{grid-area:1/1/2/3;display:flex;justify-content:space-between;align-items:center;color:var(--muted)!important;font:11px/1.3 var(--mono);letter-spacing:0}
#work .case-choice .tile-title{grid-area:2/1/3/2;font:400 clamp(24px,2.7vw,38px)/1.05 Georgia,serif;color:var(--ink)!important;letter-spacing:-.035em;white-space:normal;margin:0}
#work .case-choice .branch-description{display:block!important;position:static;width:auto;height:auto;clip-path:none;overflow:visible;grid-area:3/1/4/2;font:13px/1.45 var(--sans);color:var(--muted)!important;margin:0;max-width:52ch;min-height:0}
#work .case-choice .tile-relationship{display:none!important}
#work .case-choice .tile-top .tile-arrow{font:400 23px/1 var(--sans);color:var(--red)!important;transform:translateX(-5px);transition:transform .18s ease-out}
#work .case-choice .connection:is(:hover,:focus-visible){background:transparent!important;box-shadow:inset 2px 0 var(--red)!important}
#work .case-choice .connection:is(:hover,:focus-visible) .tile-arrow{transform:translateX(0)}
#work .case-choice .connection:focus-visible{outline:2px solid var(--red);outline-offset:3px}
#work .case-choice .connection:after,#work .case-choice .connection:before{display:none!important}
#work .case-choice:first-child .connection{padding:0 0 10px;grid-template-rows:auto auto auto auto;align-content:start;gap:8px 12px;min-height:0}
#work .case-choice:first-child .tile-top{grid-area:2/1/3/3}
#work .case-choice:first-child .tile-title{grid-area:3/1/4/2;font-size:clamp(31px,3.5vw,47px)}
#work .case-choice:first-child .branch-description{grid-area:4/1/5/3}
#work .case-cover{grid-area:1/1/2/3;position:relative;aspect-ratio:16/10;overflow:hidden;display:block;background:#e8ded2;margin-bottom:5px}
#work .case-cover img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .35s ease-out;transform:scale(1)}
#work .case-choice:first-child .connection:is(:hover,:focus-visible) .case-cover img{transform:scale(1.035)}
#work .case-choice .connection[data-opened=true] .tile-top>span:first-child::after{content:' · ✓';color:var(--red)}
#work .index-note,#work .personal-bridge,#work .mobile-introduction,#work .evidence-instrument,#work .principle-trace{display:none!important}
#work .folio-caption{display:block;color:var(--muted);font:11px/1.5 var(--sans);margin:14px 0 0}
.case .evidence-instrument{margin-top:12px}
.case .folio-introduction{font:14px/1.5 var(--sans);padding:0 0 12px;color:var(--muted);max-width:72ch}
.case .gap-handle b{font:400 27px/1 var(--sans)!important;white-space:nowrap}
.case .gap-handle span{font-size:11px!important;letter-spacing:0!important}
.source-hotspot,[data-evidence-node]{cursor:pointer;touch-action:manipulation}
@media(max-width:760px){#work{padding:22px 20px 36px}#work .reading-cover{display:block;padding:0 0 16px;margin-bottom:18px}#work .reading-cover h1{font-size:48px}#work .reading-cover .cover-context{font-size:13px;margin-top:9px}#work .reading-cover .cover-context strong{font-size:13px;margin-bottom:2px}#work .constellation.gap-tabs{display:block}#work .case-choice:first-child{border-bottom:1px solid var(--rule)!important}#work .case-choice:first-child .connection{padding-bottom:13px}#work .case-cover{aspect-ratio:16/8.5}#work .case-choice .connection[data-id]{padding:12px 4px;gap:4px 8px}#work .case-choice .tile-title{font-size:25px}#work .case-choice:first-child .tile-title{font-size:30px}#work .case-choice .branch-description{font-size:12px}}
@media(prefers-reduced-motion:reduce){#work .case-cover img,#work .tile-arrow{transition:none!important;transform:none!important}}
.principle-trace .thread-journey{font:11px/1.5 var(--mono);color:var(--muted);border-left:2px solid var(--rule);padding-left:10px;margin:0;overflow-wrap:anywhere}
.principle-trace .thread-journey[hidden]{display:none!important}
.atlas-branches path[data-return=true]{stroke:var(--red);stroke-width:2.6}

#work .case-choice .tile-top:before,#work .case-choice .tile-top:after{content:none!important;display:none!important}
#work .case-choice .tile-top .tile-arrow{position:static;transform:none;flex:none;margin-left:auto}
#work .case-choice .tile-top>span:first-child{white-space:normal;overflow:visible;width:auto;height:auto;clip-path:none;position:static}
#work .case-choice .connection[data-id]{align-content:start}
#work .case-choice:first-child .connection{padding-top:0}
#work .case-choice .connection:active{background:var(--light)!important}
#work .case-choice .connection[data-opened=true] .tile-top>span:first-child::after{content:none}
.case .identity-poster,.case .poster-mobile-half{display:none!important}
.case .case-body{display:grid;grid-template-columns:minmax(0,1fr)!important;gap:12px;margin-top:0!important}.case{gap:12px!important}.case .evidence-instrument{margin:0!important}.case .principle-trace,.case .source-archive{margin:12px 0!important}.case .margin-discovery{margin-top:8px}.case .case-bottom{margin-top:20px}
.case .case-body .case-text{order:0;display:block;max-width:88ch}
.case .case-body .case-text .role{font:12px/1.4 var(--mono);margin:0 0 9px;color:var(--muted)}
.case .case-body .summary{font:400 clamp(20px,2.4vw,31px)/1.25 var(--serif);letter-spacing:-.025em;max-width:62ch;margin:0 0 12px}
.case .case-body .case-visual{order:1;min-width:0}
.case[data-file=lair] .case-visual{display:none}
.case .case-detail{margin:0 0 18px!important;border-left:1px solid var(--rule);padding:14px 18px}
.case .case-toggle{min-height:44px;display:flex;align-items:center;justify-content:space-between;width:100%;border:0;border-block:1px solid var(--rule);padding:8px 0;color:var(--ink);font:600 13px/1.4 var(--sans);text-align:left;margin:18px 0 0}
.case .case-toggle:is(:hover,:focus-visible){background:var(--light);color:var(--red)}
.case .folio-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px 20px;border-top:1px solid var(--rule);padding:12px 0;margin-top:10px}
.case .folio-toolbar .folio-introduction{margin:0;padding:0;font-size:14px;max-width:68ch}
.case .stage .gap-seam .gap-handle{position:relative;inset:auto!important;display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:8px;width:100%!important;max-width:none!important;height:44px!important;min-height:44px;padding:9px 14px;border:1px solid #aa927c;border-radius:0;background:#e8ded2!important;color:#382f29!important;writing-mode:horizontal-tb!important;cursor:pointer;touch-action:manipulation;white-space:normal}
.case .stage .gap-seam .gap-handle span{order:0;writing-mode:horizontal-tb!important;font:600 13px/1.3 var(--sans)!important;letter-spacing:0!important;text-align:left}
.case .stage .gap-seam .gap-handle b{order:1;font:400 20px/1 var(--sans)!important}
.case .stage .gap-seam .gap-handle:is(:hover,:focus-visible){background:#d8c3ad!important;outline:2px solid var(--red);outline-offset:-3px}
.case .stage .gap-spread{height:auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto;gap:12px 16px;overflow:visible;background:transparent;border:0;box-shadow:none;isolation:isolate}
.case .stage .gap-pane:first-child,.case .stage .gap-pane:last-of-type{display:flex;flex-direction:column;position:relative;border:1px solid var(--rule);min-width:0;min-height:0;background:#fffdf9}
.case .stage .gap-pane:first-child{grid-area:1/1}.case .stage .gap-pane:last-of-type{grid-area:1/2}
.case .stage .gap-label{position:static;clip-path:none;white-space:normal;overflow:visible;width:auto;height:auto;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;font:600 12px/1.3 var(--sans);background:#eee5db;color:var(--ink)}
.case .stage .gap-visual{height:clamp(210px,32vw,420px);min-height:0;flex:none;width:100%;overflow:hidden}
.case .stage .gap-pane .gap-action{min-height:44px;width:100%;max-width:none;border:0;border-top:1px solid var(--rule);padding:8px 12px;font:600 12px/1.3 var(--sans);white-space:normal;text-align:left}
.case .stage .gap-pane .gap-action[hidden]{display:none!important}
.case .stage .gap-seam{grid-area:2/1/3/3;position:relative;width:100%;height:calc(44px + var(--decision-height,0px));min-height:44px;overflow:hidden;background:none!important;border:0!important}
.case .stage .gap-seam .decision-note{position:relative;inset:auto;width:100%;height:max-content;min-height:max-content;flex:none!important;display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:8px;padding:16px 18px;background:#eee5db!important;border:0!important;border-left:3px solid var(--red)!important;overflow:visible;color:var(--ink);font:14px/1.5 var(--sans);box-sizing:border-box}
.case .stage .gap-seam .decision-note>small:first-child,.case .stage .gap-seam .decision-note>strong{position:static;width:auto;height:auto;clip-path:none;white-space:normal;overflow:visible}
.case .stage .gap-seam .decision-note>strong{font:400 clamp(22px,2.7vw,34px)/1.15 var(--serif);letter-spacing:-.025em}
.case .stage .gap-seam .decision-note>p{margin:0;max-width:85ch;font:14px/1.5 var(--sans)}
.case .stage .decision-note>small{font:600 11px/1.3 var(--mono)}
.case .stage .decision-note[hidden]{display:none!important}
.case .stage .decision-note .trace-options{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0}
.case .stage .decision-note .trace-options[hidden]{display:none!important}
.case .stage .decision-note .trace-options button{min-height:44px;font:600 12px/1.3 var(--sans);padding:6px 12px}
.case .stage .decision-note>a,.case .stage .decision-note>.decision-principle{justify-self:start;min-height:44px;padding:8px 0;display:flex;align-items:center;font:600 12px/1.4 var(--sans);width:auto;text-align:left}
.case .stage .decision-note>a[hidden],.case .stage .decision-note>.decision-principle[hidden]{display:none!important}
.case .stage .gap-spread .evidence-threads{overflow:visible;pointer-events:none}
.case .stage .gap-spread .evidence-threads path:not(.relation-edge){stroke-width:1.5;opacity:.85}
.case .source-archive{margin:16px 0}
.case .source-archive summary{min-height:44px;cursor:pointer}
@media(max-width:760px){.case .folio-toolbar{align-items:flex-start;flex-direction:column}.case .stage .gap-spread{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;gap:8px}.case .stage .gap-pane:first-child{grid-area:1/1}.case .stage .gap-pane:last-of-type{grid-area:3/1}.case .stage .gap-seam{grid-area:2/1}.case .stage .gap-pane .gap-visual{height:clamp(152px,46vw,248px)}.case .stage .gap-label{font-size:11px;padding:8px}.case .stage .gap-seam .decision-note{padding:12px}.case .stage .decision-note>p{font-size:13px}.case .case-body .summary{font-size:22px}.case .case-body .role{font-size:11px}}
@media(min-width:761px) and (max-height:500px){.case .stage .gap-pane .gap-visual{height:clamp(145px,40svh,225px)}}

/* Related evidence is intentionally quiet until explicitly unfolded. */
@media(prefers-reduced-motion:reduce){.atlas-branches path{transition:none}}
`;document.head.append(style);
const posterHeader=document.querySelector('#work .index-header');posterHeader.hidden=true;
const glyph=document.querySelector('.brand-glyph');const featherMarkup='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path class="feather-shaft" d="M6 29 Q18 18 25 3"/><g><path class="feather-barb" data-branch="handoff" d="M11 24 Q5 17 9 13 M11 24 Q23 24 27 17"/><path class="feather-barb" data-branch="constraints" d="M15 20 Q9 13 13 8 M15 20 Q25 20 29 12"/><path class="feather-barb" data-branch="evidence" d="M18 15 Q13 8 19 4 M18 15 Q27 15 29 7"/><path class="feather-barb" data-branch="outcomes" d="M21 10 Q18 5 24 2 M21 10 Q27 10 28 4"/><path class="feather-barb" data-branch="feedback" d="M8 27 Q4 24 5 20 M8 27 Q17 28 21 24"/></g></svg>';glyph.innerHTML=featherMarkup;const icon=document.querySelector('link[rel=icon]');icon.href='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#c8ad92"/><path d="M7 29 Q22 14 26 3 Q8 3 7 23 Q18 30 27 9 Q21 19 13 22" fill="white"/></svg>');
const left=document.createElement('figure'),right=document.createElement('figure'),spread=document.createElement('div'),seam=document.createElement('div'),tabs=document.createElement('div');spread.className='gap-spread';left.className=right.className='gap-pane';seam.className='gap-seam';left.innerHTML='<figcaption class="gap-label"><span></span><span>01</span></figcaption><div class="gap-visual"></div><a class="gap-action"><span></span>↗</a>';right.innerHTML='<figcaption class="gap-label"><span></span><span>02</span></figcaption><div class="gap-visual"></div><a class="gap-action"><span></span>↗</a>';spread.append(left,right,seam);stage.querySelector('.stage-heading').after(spread);const art=stage.querySelector('.stage-art');right.querySelector('.gap-visual').append(art);const rightText=document.createElement('div');rightText.className='gap-text';right.querySelector('.gap-visual').append(rightText);

tabs.className='gap-tabs';tabs.setAttribute('role','group');stage.querySelector('.stage-heading').append(tabs);for(const c of cases){const b=document.createElement('button');b.type='button';b.textContent=({lair:'L’AiR',urmart:'UrMart',space:'SPACE',physical:'Physical',research:'Research'})[c.id];b.dataset.case=c.id;b.addEventListener('click',()=>{pinnedPreview=c.id;previewId=c.id;refreshIndex()});tabs.append(b)}
const content={lair:{image:'kiosk-v4b.jpg',alt:'Original L’AiR V4 B landscape draft',a:['ORIGINAL DRAFT / V4 B','原始設計稿 / V4 B'],b:['FIELD EVIDENCE / AIRPORT','現場證據 / 桃園機場'],action:['INSPECT THE DECISION','檢視設計決策'],href:'#study'},urmart:{image:'urmart.jpeg',alt:'UrMart blog redesign from résumé',a:['EDITORIAL / BLOG','內容 / 部落格'],b:['REPORTED CONVERSION','履歷記載轉換率'],text:['2.5×','2.5×'],detail:['Up to · exact funnel unavailable','最高 · 無完整漏斗數據']},space:{a:['VENUE / CURATOR','場館 / 策展者'],b:['EXHIBITOR / CONTENT','參展商 / 內容'],left:['Floor plan.','平面圖。'],text:['Upload content.','上傳內容。'],detail:['Documented elements · schematic','已記錄項目 · 示意']},physical:{image:'exhibition.jpeg',alt:'Exhibition projects from résumé',a:['PHYSICAL / INPUT','實體 / 輸入'],b:['DIGITAL / RESPONSE','數位 / 回應'],text:['Controller → task → spectator','控制器 → 任務 → 觀眾'],detail:['Documented VR contexts · not a simulation','已記錄 VR 情境 · 非模擬']},research:{a:['OBSERVATION / SESSION','觀察 / 測試'],b:['SYNTHESIS / INSIGHT','綜整 / 洞察'],left:['Interview. Transcript.','訪談。逐字稿。'],text:['Code → synthesize.','編碼 → 綜整。'],detail:['Documented workflow · no participant data','已記錄流程 · 不含參與者資料']}};
const decisions={lair:[['Link the guide to the route.','讓導覽與路線連動。'],['Feza linked exhibit lists to map routes and designed the kiosk-to-mobile hand-off. The images are separate records, not the same deployed draft.','Feza 將展品清單與地圖路線連動，並設計導覽機到手機的接續。兩張圖為不同證據，並非同一部署版本。'],'#study'],urmart:[['Bring content into the store.','讓內容進入商城。'],['The blog was moved into the main store so articles could lead directly to products. Up to 2.5× reported conversion; full funnel data is unavailable.','將部落格移入商城，使文章直接導向商品。履歷記載轉換率最高 2.5 倍；未取得完整漏斗數據。'],'#case-urmart'],space:[['Make the hand-off visible.','讓交接清楚可見。'],['Feza designed venue and curator flows for floor plans, scene templates and exhibitor uploads. Exact role permissions are not documented.','Feza 設計場館與策展者的平面圖、場景模板及參展商上傳流程。實際權限未有詳細資料。'],'#case-space'],physical:[['Design for more than the player.','設計不只服務玩家。'],['The documented VR project connects onboarding and controller task panels with a synchronized spectator display.','VR 案例包含操作引導、控制器任務面板及同步觀眾畫面。'],'#case-physical'],research:[['Turn observation into evidence.','將觀察轉成證據。'],['Sessions, transcript cleaning, coding and synthesis supported asynchronous delivery in shared documents and Miro. No participant data is shown.','透過測試、逐字稿整理、編碼與綜整，使用共享文件及 Miro 非同步交付。不展示參與者資料。'],'#case-research']};

seam.innerHTML='<button type="button" class="gap-handle" aria-expanded="false" aria-controls="gap-decision"><b aria-hidden="true">間</b><span></span></button><div id="gap-decision" class="decision-note" tabindex="0" role="region" aria-label="Design decision" hidden><small></small><strong></strong><p></p><div class="trace-options" role="group"></div><a></a></div>';
const handle=seam.querySelector('.gap-handle'),note=seam.querySelector('.decision-note'),openByCase=new Map([['lair',0]]);let id='',fraction=0,target=0,velocity=0,drag=null,ignoreClick=false,raf=0,renderedKey='',lastRenderRoute='';
// The spread is one actual mounted instrument. Case pages adopt it instead of cloning its state.
const homeAnchor=document.createComment('evidence spread home');stage.before(homeAnchor);const instrument=document.createElement('div');instrument.className='evidence-instrument';homeAnchor.after(instrument);instrument.append(stage);const readingCover=document.createElement('header');readingCover.className='reading-cover';readingCover.innerHTML='<h1 id="work-heading"></h1><p class="cover-context"><strong></strong><span></span></p>';atelier.before(readingCover);$('work').setAttribute('aria-labelledby','work-heading');
const archive=document.createElement('details'),archiveTitle=document.createElement('summary');archive.className='source-archive';archive.append(archiveTitle);lairControls.before(archive);archive.append(lairControls,lairFigure);
const handleSymbol=handle.querySelector('b');function paintHandle(){handleSymbol.textContent=target?'−':'+'}
const hint=document.createElement('small');hint.className='handle-hint';hint.setAttribute('aria-hidden','true');handle.append(hint);
for(const c of cases) $('case-'+c.id).querySelector('.case-relation').hidden=true;
const directory=tileRoot;directory.classList.add('gap-tabs');directory.setAttribute('role','group');
for(const c of cases){const link=directory.querySelector('[data-id="'+c.id+'"]'),cell=document.createElement('div');cell.className='case-choice';link.before(cell);cell.append(link);if(c.id==='lair'){const cover=document.createElement('span');cover.className='case-cover';const image=document.createElement('img');image.src='airport.webp';image.alt='';cover.append(image);link.prepend(cover)}}
const folioIntroduction=document.createElement('p');folioIntroduction.className='folio-introduction';const toolbar=document.createElement('div');toolbar.className='folio-toolbar';toolbar.append(folioIntroduction);instrument.prepend(toolbar);tabs.remove();for(const c of cases){const chapter=$('case-'+c.id),toggle=chapter.querySelector('.case-toggle');chapter.querySelector('.case-detail').before(toggle)}$('case-lair').querySelector('.case-detail').after(archive);labLink.hidden=true;
const workflowReferences=new Map();for(const key of ['space','physical','research']){const panel=$('case-'+key).querySelector(key==='physical'?'.physical-flow':'.paper-graphic');const disclosure=document.createElement('details');disclosure.className='workflow-reference';const title=document.createElement('summary');disclosure.append(title);panel.before(disclosure);disclosure.append(panel);workflowReferences.set(key,title)}
const traceOptions=note.querySelector('.trace-options'),traceSelection=new Map(),traceKeys=['field','guide','map','floor'];
const traceNames={field:['Field','現場'],guide:['Guide','數位人'],map:['Map','地圖'],floor:['Floor','樓層']};
const tracePairs={guide:'1b',map:'1a',floor:'ab'};
const traceTitles={guide:['Move the guide to the left.','將數位人移到左側。'],map:['Reprioritize the map.','重新安排地圖的優先順序。'],floor:['Move floor selection to the edge.','將樓層選擇移到右側。']};
const traceNamesOther={space:[['Floor plan','平面圖'],['Templates','場景模板'],['Uploads','上傳']],physical:[['Input','輸入'],['Task','任務'],['Spectator','觀眾']],research:[['Session','測試'],['Coding','編碼'],['Synthesis','綜整']],urmart:[['Article','文章'],['Store','商城'],['Outcome','成果'],['Reviews','評論']]};
const selectedTrace=()=>traceSelection.get(id)??'field';
const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');overlay.setAttribute('class','evidence-threads');overlay.setAttribute('aria-hidden','true');spread.append(overlay);
const paths=[0,1].map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('pathLength','1');overlay.append(p);return p});
let probePointer=null,probeFocus=null;
const relationEdges=[0,1].map(()=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class','relation-edge');overlay.prepend(p);return p});
const marks=[left,right].map(pane=>{const marker=document.createElement('div');marker.className='source-mark';marker.hidden=true;pane.querySelector('.gap-visual').append(marker);return marker});
// The visual links terminate at the actual contained image rectangles. No fabricated source annotations.
const sourceVisual=left.querySelector('.gap-visual');const sourceImg=document.createElement('img');sourceVisual.prepend(sourceImg);const sourceText=document.createElement('div');sourceText.className='gap-text';sourceVisual.prepend(sourceText);
const sourceHotspots=['guide','map','floor'].map((key,i)=>{const b=document.createElement('button');b.type='button';b.className='source-hotspot';b.dataset.annotation=key;b.textContent=String(i+1).padStart(2,'0');b.hidden=true;sourceVisual.append(b);b.addEventListener('click',()=>selectTrace(key));b.addEventListener('pointerenter',()=>{b.dataset.inspecting='true';drawMarks()});b.addEventListener('pointerleave',()=>{delete b.dataset.inspecting;drawMarks()});b.addEventListener('focus',()=>{b.dataset.inspecting='true';drawMarks()});b.addEventListener('blur',()=>{delete b.dataset.inspecting;drawMarks()});return b});
const evidenceNodes=[left,right].map(pane=>{const n=document.createElement('div');n.className='evidence-nodes';n.hidden=true;pane.querySelector('.gap-visual').append(n);return n});
const metricGraph=document.createElement('div');metricGraph.className='spread-metric';metricGraph.hidden=true;metricGraph.innerHTML='<strong></strong><div><span></span><i></i></div><div><span></span><i></i></div><small></small>';right.querySelector('.gap-visual').append(metricGraph);
function renderNodes(){const sets={space:[[0,1],[2]],physical:[[0],[1,2]],research:[[0],[1,2]],urmart:[[0,1],[2,3]]};for(let i=0;i<2;i++){const group=evidenceNodes[i],items=sets[id]?.[i];group.hidden=!items;if(!items)continue;const key=id+'|'+lang;if(group.dataset.key!==key){group.dataset.key=key;group.replaceChildren();for(const k of items){const b=document.createElement('button');b.type='button';b.dataset.evidenceNode=k;b.textContent=pair(traceNamesOther[id][k]);b.addEventListener('click',()=>selectTrace(k));const probe=e=>{if(e.pointerType==='mouse'&&probePointer!==b){probePointer=b;drawRelations()}};b.addEventListener('pointerenter',probe);b.addEventListener('pointermove',probe);b.addEventListener('pointerleave',()=>{if(probePointer===b){probePointer=null;drawRelations()}});b.addEventListener('focus',()=>{probePointer=null;probeFocus=b;drawRelations()});b.addEventListener('blur',()=>{if(probeFocus===b)probeFocus=null;drawRelations()});group.append(b)}}for(const b of group.children)b.setAttribute('aria-pressed',String(Number(b.dataset.evidenceNode)===traceSelection.get(id)));group.dataset.overlay=String((i===0&&!!content[id].image)||(i===1&&id==='urmart'));group.setAttribute('role','group');group.setAttribute('aria-label',pair(i===0?content[id].a:content[id].b))}traceOptions.hidden=id!=='lair';metricGraph.hidden=id!=='urmart';if(id==='urmart'){const review=traceSelection.get(id)===3;rightText.hidden=true;right.querySelector('.gap-label span').textContent=review?tr('REPORTED REVIEW SUBMISSIONS','履歷記載評論提交率'):pair(content.urmart.b);metricGraph.querySelector('strong').textContent=review?'1% → 3%':'≤ 2.5×';const rows=metricGraph.querySelectorAll('div');for(const [i,[val,width]] of (review?[['1%',33.333],['3%',100]]:[['1×',40],['2.5×',100]]).entries()){rows[i].querySelector('span').textContent=val;rows[i].querySelector('i').style.setProperty('--bar-width',width+'%')}metricGraph.querySelector('small').textContent=review?tr('Reported rates · bars scaled to 3%','履歷記載比率 · 長條以 3% 為基準'):tr('Reported maximum · not raw counts or causal attribution','記載最高倍數 · 非原始計數或因果歸因')}else if(id in flowState){if(!content[id].image)sourceText.hidden=true;rightText.hidden=true}}
const alternateImg=document.createElement('img');alternateImg.hidden=true;right.querySelector('.gap-visual').prepend(alternateImg);
function imageFor(pane){return [...pane.querySelectorAll('.gap-visual img')].find(im=>!im.hidden&&!im.closest('[hidden]'))}
function rectFor(im,key,annotation){if(!im||!im.complete||!im.naturalWidth||!coords[annotation]?.[key])return null;const r=im.getBoundingClientRect(),ratio=Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight),w=im.naturalWidth*ratio,h=im.naturalHeight*ratio,[x,y,ww,hh]=coords[annotation][key];return {x:r.x+(r.width-w)/2+x*w,y:r.y+(r.height-h)/2+y*h,w:ww*w,h:hh*h}}
function drawRelations(){spread.dataset.kind=id;const r=spread.getBoundingClientRect(),nodes=[...spread.querySelectorAll('[data-evidence-node]')],byIndex=new Map(nodes.map(n=>[Number(n.dataset.evidenceNode),n]));const edges=id==='space'?[[0,1],[2,1]]:id==='research'||id==='physical'||id==='urmart'?[[0,1],[1,2]]:[];
 const selected=traceSelection.get(id),seamRect=seam.getBoundingClientRect(),mobile=innerWidth<=760,probe=[probePointer,probeFocus].find(b=>b?.isConnected&&!b.closest('[hidden]')),candidate=probe?Number(probe.dataset.evidenceNode):null;for(const b of nodes){const k=Number(b.dataset.evidenceNode);b.dataset.probe=String(b===probe);b.dataset.neighbor=String(candidate!==null&&k!==candidate&&edges.some(e=>e.includes(k)&&e.includes(candidate)))}
 const curve=(x1,y1,x2,y2,vertical)=>vertical?'M'+x1+' '+y1+' C'+x1+' '+((y1+y2)/2)+' '+x2+' '+((y1+y2)/2)+' '+x2+' '+y2:'M'+x1+' '+y1+' C'+((x1+x2)/2)+' '+y1+' '+((x1+x2)/2)+' '+y2+' '+x2+' '+y2;
 for(const [i,path] of relationEdges.entries()){const edge=edges[i];path.setAttribute('d','');path.dataset.relation=id==='urmart'&&i===1?'reported':'workflow';if(!edge||!r.width)continue;let a=byIndex.get(edge[0]),b=byIndex.get(edge[1]);if(!a||!b||a.closest('[hidden]')||b.closest('[hidden]'))continue;const active=edge.includes(selected);path.dataset.active=String(active);path.dataset.preview=String(candidate!==null&&edge.includes(candidate));
 const same=a.parentElement===b.parentElement;if(!same&&a.closest('.gap-pane')===right)[a,b]=[b,a];let ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();let vertical=same?Math.abs(ar.y-br.y)>Math.abs(ar.x-br.x):mobile;if(same&&(vertical?ar.y>br.y:ar.x>br.x))[ar,br]=[br,ar];
 const x1=(vertical?ar.x+ar.width/2:ar.right)-r.x,y1=(vertical?ar.bottom:ar.y+ar.height/2)-r.y,x2=(vertical?br.x+br.width/2:br.left)-r.x,y2=(vertical?br.top:br.y+br.height/2)-r.y;
 if(same||!mobile||fraction<.55){path.setAttribute('d',curve(x1,y1,x2,y2,vertical));continue}if(!active&&!(candidate!==null&&edge.includes(candidate)))continue;
 // An open decision separates the two sources. The selected relationship
 // reaches the two edges, rather than drawing across or obscuring its text.
 const tx=mobile?seamRect.x+seamRect.width/2-r.x:seamRect.left-r.x,ty=mobile?seamRect.top-r.y:seamRect.y+seamRect.height/2-r.y,ux=mobile?tx:seamRect.right-r.x,uy=mobile?seamRect.bottom-r.y:ty;path.setAttribute('d',curve(x1,y1,tx,ty,mobile)+' '+curve(ux,uy,x2,y2,mobile))}}

function drawMarks(){overlay.style.setProperty('--decision-thread',Math.max(0,Math.min(1,(fraction-.55)/.45)));drawRelations();const trace=selectedTrace(),keys=tracePairs[trace];const r=spread.getBoundingClientRect();if(!r.width||!r.height)return;overlay.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);const n=note.getBoundingClientRect();for(const b of sourceHotspots){const key=b.dataset.annotation,box=id==='lair'&&trace==='field'?rectFor(sourceImg,'b',key):null;b.hidden=!box;if(!box)continue;const v=sourceVisual.getBoundingClientRect();b.style.left=(box.x+box.w/2-v.x)+'px';b.style.top=(box.y+box.h*.32-v.y)+'px';b.setAttribute('aria-label',pair(traceTitles[key]));b.title=pair(traceTitles[key]);b.dataset.number=b.textContent.trim()}for(let i=0;i<2;i++){const pane=[left,right][i],mark=marks[i],preview=i===0&&id==='lair'&&trace==='field'?sourceHotspots.find(b=>b.dataset.inspecting):null,box=id==='lair'&&keys?rectFor(imageFor(pane),keys[i],trace):preview?rectFor(sourceImg,'b',preview.dataset.annotation):null;mark.hidden=!box;paths[i].setAttribute('d','');if(!box)continue;const vr=pane.querySelector('.gap-visual').getBoundingClientRect();Object.assign(mark.style,{left:(box.x-vr.x)+'px',top:(box.y-vr.y)+'px',width:box.w+'px',height:box.h+'px'});if(!keys||fraction<.55||!n.width)continue;const x=box.x+box.w/2-r.x,y=box.y+box.h/2-r.y,tx=n.x+n.width*(i?.75:.25)-r.x,ty=n.y-r.y;const d=`M${x} ${y} C${x} ${y+(ty-y)*.65} ${tx} ${ty-15} ${tx} ${ty}`;paths[i].setAttribute('d',d)}}
const ro=new ResizeObserver(drawMarks);ro.observe(spread);for(const im of [sourceImg,alternateImg,art.querySelector('img')]) im.addEventListener('load',drawMarks);
function showImage(im,src,alt){if(im.getAttribute('src')!==src)im.src=src;im.alt=alt;im.hidden=false}
function paint(){const expanded=target===1;const visible=fraction>.001||expanded;note.hidden=!visible;note.inert=!expanded||fraction<.92;note.style.opacity=String(Math.min(1,fraction*1.6));const height=visible?note.getBoundingClientRect().height:0;seam.style.setProperty('--decision-height',(height*fraction)+'px');handle.setAttribute('aria-expanded',String(expanded));handle.querySelector('span').textContent=expanded?tr('Hide design decision','收合設計決策'):tr('Show design decision','展開設計決策');hint.textContent='';archiveTitle.textContent=tr('Original drafts and field record','原始設計稿與現場紀錄');note.setAttribute('aria-label',tr('Design decision','設計決策'));paintHandle();if(instrument.hidden)return;drawMarks()}
function springSample(value,speed,goal,dt,k=22){const x=value-goal,b=speed+k*x,e=Math.exp(-k*dt);const next=goal+(x+b*dt)*e;const bounded=Math.max(0,Math.min(1,next));return [bounded,bounded===next?(speed-k*b*dt)*e:0]}
function stopMotion(){if(raf)cancelAnimationFrame(raf);raf=0}
function animate(to){if(to&&stage.dataset.case===id&&(activeRoute==='work'||activeRoute==='case-'+id)){syncEvidencePrinciple(selectedTrace());renderPrinciples()}if(!to&&note.contains(document.activeElement))handle.focus({preventScroll:true});stopMotion();target=to;openByCase.set(id,to);paint();if(reduce.matches){fraction=target;velocity=0;paint();return}
 // Critically damped analytic integration. Reversals keep live position and velocity.
 let previousTime=performance.now();
 function tick(now){raf=0;const dt=Math.max(.001,Math.min(.064,(now-previousTime)/1000));previousTime=now;[fraction,velocity]=springSample(fraction,velocity,target,dt);if(Math.abs(fraction-target)<.002&&Math.abs(velocity)<.035){fraction=target;velocity=0;paint();return}paint();raf=requestAnimationFrame(tick)}
 if(Math.abs(fraction-target)<.002&&Math.abs(velocity)<.035){fraction=target;velocity=0;paint();return}raf=requestAnimationFrame(tick)}
function releaseDrag(){if(!drag)return;const old=drag;drag=null;seam.dataset.dragging='false';old.grip.dataset.dragging='false';if(old.grip.hasPointerCapture(old.pointer))old.grip.releasePointerCapture(old.pointer)}
for(const [side,pane] of [left,right].entries()){pane.querySelector('.gap-action').addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||activeRoute!=='case-'+id||e.currentTarget.hash!=='#'+activeRoute)return;e.preventDefault();e.stopPropagation();if(id==='lair'){const detail=$('detail-lair');if(detail.hidden)toggleCase('lair',true);detail.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});detail.tabIndex=-1;detail.focus({preventScroll:true});return}const key=side?(id==='urmart'?traceSelection.get(id)===3?3:2:2):0;selectTrace(key);handle.focus({preventScroll:true});stage.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'})})}
function selectTrace(key){traceSelection.set(id,key);syncEvidencePrinciple(key);if(id==='urmart'){if(key===3){metricChoice=1;renderMetrics(commerce)}else{commerceStep=key;metricChoice=0;renderMetrics(commerce);renderCommercePath()}window.refreshEvidence()}else if(id in flowState){flowState[id]=key;renderFlow($('case-'+id),id);window.refreshEvidence()}render();if(!target)animate(1)}
function renderOptions(){const options=id==='lair'?traceKeys:traceNamesOther[id].map((_,i)=>i);const current=id==='lair'?selectedTrace():traceSelection.get(id);const key=id+'|'+lang;if(traceOptions.dataset.key!==key){traceOptions.dataset.key=key;traceOptions.replaceChildren();for(const k of options){const b=document.createElement('button');b.type='button';b.dataset.trace=k;b.textContent=pair(id==='lair'?traceNames[k]:traceNamesOther[id][k]);b.addEventListener('click',()=>selectTrace(k));traceOptions.append(b)}}for(const b of traceOptions.children)b.setAttribute('aria-pressed',String(String(current)===b.dataset.trace));traceOptions.setAttribute('aria-label',tr('Trace a documented design decision','追蹤已記錄的設計決策'))}
const introParagraph=document.querySelector('#work .index-intro p'),introOrigin=document.createComment('intro paragraph origin');introParagraph.before(introOrigin);function placeIntro(){if(innerWidth<=760){if(introParagraph.parentElement!==atelier){directory.before(introParagraph);introParagraph.classList.add('mobile-introduction')}}else if(introParagraph.parentElement!==introOrigin.parentElement){introOrigin.after(introParagraph);introParagraph.classList.remove('mobile-introduction')}}
function mount(){const inCase=activeRoute.startsWith('case-');stage.dataset.context=inCase?'case':'index';instrument.hidden=!inCase;instrument.inert=!inCase;if(inCase){const chapter=$(activeRoute);if(instrument.parentElement!==chapter)chapter.querySelector('.case-body').after(instrument);stage.setAttribute('aria-labelledby',activeRoute+'-title');const h=chapter.querySelector('h3');h.id=activeRoute+'-title'}else if(instrument.parentElement!==atelier)homeAnchor.after(instrument)}
function render(){const contextChanged=activeRoute!==lastRenderRoute;const previousId=id;for(const title of workflowReferences.values())title.textContent=tr('WORKFLOW REFERENCE / FULL RELATIONSHIP','流程參考 / 完整關係');if(activeRoute!==lastRenderRoute){probePointer=probeFocus=null;if(drag){releaseDrag();animate(target)}lastRenderRoute=activeRoute}mount();const next=stage.dataset.case||'lair',d=content[next];if(readingCover.dataset.language!==lang){readingCover.dataset.language=lang;readingCover.querySelector('h1').textContent=tr('Selected work','精選作品');readingCover.querySelector('strong').textContent=tr('Feza Cheng · Product designer','鄭羽 · 產品設計師');readingCover.querySelector('.cover-context span').textContent=tr('I design the space between people and products. Here are five projects, from public interfaces to commerce and research.','我設計人與產品之間的體驗。以下是五項作品，涵蓋公共介面、電商與研究。');for(const c of cases)directory.querySelector('[data-id="'+c.id+'"] .branch-description').textContent=pair(c.summary)}for(const c of cases)directory.querySelector('[data-id="'+c.id+'"] .branch-description').textContent=pair(c.summary);directory.setAttribute('aria-label',tr('Selected work','精選作品'));folioIntroduction.textContent=next==='lair'?tr('Compare the original draft with the airport deployment. Select 01, 02 or 03 to inspect a specific change.','比較原始設計稿與機場部署紀錄。點選 01、02 或 03，查看具體設計變更。'):tr('Explore the documented evidence. Select a step or outcome to see the decision behind it.','探索已記錄的證據。點選流程步驟或成果，查看背後的設計決策。');if(next!==id){stopMotion();releaseDrag();velocity=0;id=next;target=fraction=openByCase.get(id)||0}if((contextChanged||previousId!==id)&&(activeRoute==='work'||activeRoute.startsWith('case-'))){activePrinciple='';if(target||traceSelection.has(id))syncEvidencePrinciple(selectedTrace())}const trace=selectedTrace(),key=next+'|'+lang+'|'+trace+'|'+traceSelection.get(next);if(renderedKey!==key){renderedKey=key;left.querySelector('.gap-label span').textContent=pair(d.a);right.querySelector('.gap-label span').textContent=pair(d.b);sourceImg.hidden=!d.image;sourceText.hidden=!!d.image;if(d.image)showImage(sourceImg,d.image,d.alt);else sourceText.textContent=pair(d.left);art.hidden=id!=='lair';alternateImg.hidden=true;rightText.hidden=id==='lair';rightText.replaceChildren();if(d.text){rightText.append(document.createTextNode(pair(d.text)));const small=document.createElement('small');small.textContent=pair(d.detail);rightText.append(small)}const a=left.querySelector('a'),b=right.querySelector('a');if(id==='lair'&&trace==='field')left.querySelector('.gap-label span').textContent=tr('V4 B / 3 DESIGN DECISIONS','V4 B / 3 項設計決策');a.href=d.href||'#case-'+id;b.href='#case-'+id;const verbs={lair:[['INSPECT THE DRAFT','檢視設計稿'],['READ THE FIELD RECORD','閱讀現場紀錄']],urmart:[['EXPLORE THE ARTICLE','檢視文章'],['INSPECT THE OUTCOME','檢視成果']],space:[['INSPECT FLOOR PLAN','檢視平面圖'],['INSPECT EXHIBITOR FLOW','檢視參展商流程']],physical:[['INSPECT INPUT','檢視輸入'],['INSPECT SPECTATOR DISPLAY','檢視觀眾畫面']],research:[['INSPECT SESSION','檢視測試'],['INSPECT SYNTHESIS','檢視綜整']]};a.querySelector('span').textContent=pair(verbs[id][0]);b.querySelector('span').textContent=pair(verbs[id][1]);const dec=decisions[id];note.querySelector('small').textContent=tr('WHAT FEZA CHANGED','FEZA 的設計決策');note.querySelector('strong').textContent=pair(dec[0]);note.querySelector('p').textContent=pair(dec[1]);const action=note.querySelector('a');action.href=dec[2];action.textContent=tr('FOLLOW THE EVIDENCE ↗','追蹤設計證據 ↗');if(id==='lair'&&tracePairs[trace]){const pairKey=tracePairs[trace];const [f1,f2]=[...pairKey].map(k=>frames[k]);showImage(sourceImg,f1.src,pair(f1.alt));showImage(alternateImg,f2.src,pair(f2.alt));art.hidden=true;rightText.hidden=true;left.querySelector('.gap-label span').textContent=f1.label;right.querySelector('.gap-label span').textContent=f2.label;a.href=b.href='#study';a.querySelector('span').textContent=b.querySelector('span').textContent=tr('OPEN COMPARISON','開啟比較');note.querySelector('strong').textContent=pair(traceTitles[trace]);note.querySelector('p').textContent=pair(noteText[trace]);}else if(traceSelection.has(id)&&id!=='lair'){const i=traceSelection.get(id);note.querySelector('strong').textContent=pair(traceNamesOther[id][i]);if(id in flowCopy)note.querySelector('p').textContent=pair(flowCopy[id][i]);if(id==='urmart')note.querySelector('p').textContent=i>=2?pair(metricCopy[i===3?1:0]):i===0?tr('The blog was moved into the main store.','部落格移入電商本站。'):tr('Editorial content could lead directly to products within the store.','文章可直接導向站內商品。');if(id==='urmart'&&i===3){rightText.firstChild.textContent='1% → 3%';rightText.querySelector('small').textContent=tr('Reported review submission rate','履歷記載評論提交率')}}}for(const pane of [left,right])pane.querySelector('.gap-action').hidden=id!=='lair'||!!tracePairs[trace];note.querySelector('a').hidden=id!=='lair';renderOptions();renderNodes();syncDecisionPrinciple();paint();syncViewer();renderPrinciples()}
// A source viewer is an explicit detail view of the selected evidence, not a
// different screenshot. Fit, pan and pinch share one measured image transform.
const zoomButtons=[left,right].map((pane,i)=>{const b=document.createElement('button');b.type='button';b.className='evidence-enlarge';b.hidden=true;b.addEventListener('click',()=>openViewer(i));pane.querySelector('.gap-visual').append(b);return b});
const viewer=document.createElement('dialog');viewer.className='evidence-viewer';viewer.setAttribute('aria-labelledby','viewer-title');viewer.innerHTML='<header class="viewer-head"><strong id="viewer-title"></strong><button type="button" data-viewer-close></button></header><div class="viewer-viewport"><img class="viewer-image" alt=""><div class="viewer-mark" hidden></div><div class="viewer-hotspots"></div></div><div class="viewer-tools"><button type="button" data-zoom="out">−</button><output aria-live="polite"></output><button type="button" data-zoom="in">+</button><button type="button" data-zoom="reset"></button></div><div class="viewer-traces" hidden></div><p class="viewer-help"></p>';document.body.append(viewer);
const viewport=viewer.querySelector('.viewer-viewport'),viewerImage=viewer.querySelector('.viewer-image'),viewerMark=viewer.querySelector('.viewer-mark'),viewerHotspots=viewer.querySelector('.viewer-hotspots'),viewerTraces=viewer.querySelector('.viewer-traces'),viewerClose=viewer.querySelector('[data-viewer-close]');
let viewerSide=0,viewerTrigger=null,viewerZoom=1,vx=0,vy=0,viewerImageKey='',viewerSelection=false,viewerFocus=null;const pointers=new Map();let gesture=null;
// A completed, stationary touch activates exactly once. Browser compatibility clicks can be suppressed after a pinch/pan.
function bindViewerControl(button,action){let touch=null;button.addEventListener('touchstart',e=>{const t=e.changedTouches[0];touch=e.touches.length===1?{id:t.identifier,x:t.clientX,y:t.clientY}:null},{passive:true});button.addEventListener('touchcancel',()=>{touch=null},{passive:true});button.addEventListener('touchend',e=>{const start=touch;touch=null;if(!start||button.disabled||e.touches.length)return;const t=[...e.changedTouches].find(v=>v.identifier===start.id);if(!t||Math.hypot(t.clientX-start.x,t.clientY-start.y)>12||!button.contains(document.elementFromPoint(t.clientX,t.clientY)))return;e.preventDefault();action()},{passive:false});button.addEventListener('click',action)}
function syncZoomButtons(){for(let i=0;i<2;i++){const b=zoomButtons[i],im=imageFor([left,right][i]);b.hidden=!im;b.textContent=tr('＋ ZOOM','＋ 放大');b.setAttribute('aria-label',tr('Enlarge evidence: ','放大證據：')+[left,right][i].querySelector('.gap-label span').textContent)}}
function viewerGeometry(){const w=viewport.clientWidth,h=viewport.clientHeight,nw=viewerImage.naturalWidth||1,nh=viewerImage.naturalHeight||1,f=Math.min(w/nw,h/nh);return {w,h,iw:nw*f,ih:nh*f}}
function constrain(v,viewportSize,imageSize){return imageSize<=viewportSize?(viewportSize-imageSize)/2:Math.max(viewportSize-imageSize,Math.min(0,v))}
function paintViewer(preserveFocus=false){if(!viewer.open)return;const g=viewerGeometry(),w=g.iw*viewerZoom,h=g.ih*viewerZoom;if(preserveFocus===true&&viewerFocus){vx=g.w/2-viewerFocus.x*w;vy=g.h/2-viewerFocus.y*h}vx=constrain(vx,g.w,w);vy=constrain(vy,g.h,h);Object.assign(viewerImage.style,{width:w+'px',height:h+'px',transform:`translate(${vx}px,${vy}px)`});if(preserveFocus!==true||!viewerFocus)viewerFocus={x:(g.w/2-vx)/Math.max(1,w),y:(g.h/2-vy)/Math.max(1,h)};viewer.dataset.zoom=viewerZoom.toFixed(3);viewer.querySelector('output').textContent=Math.round(viewerZoom*100)+'%';viewer.querySelector('[data-zoom=out]').disabled=viewerZoom<=1.001;viewer.querySelector('[data-zoom=in]').disabled=viewerZoom>=3.999;viewer.querySelector('[data-zoom=reset]').disabled=viewerZoom<=1.001;
 const key=selectedTrace(),pairKey=tracePairs[key],box=id==='lair'&&pairKey?coords[key]?.[pairKey[viewerSide]]:null;viewerMark.hidden=!box;if(box)Object.assign(viewerMark.style,{left:(vx+box[0]*w)+'px',top:(vy+box[1]*h)+'px',width:box[2]*w+'px',height:box[3]*h+'px'});for(const b of viewerHotspots.children){const a=coords[b.dataset.annotation]?.b;if(!a)continue;const x=vx+(a[0]+a[2]/2)*w,y=vy+(a[1]+a[3]*.32)*h;Object.assign(b.style,{left:x+'px',top:y+'px'});b.hidden=x<22||x>g.w-22||y<22||y>g.h-22}}
function setViewerZoom(z,x,y){const g=viewerGeometry();x=x??g.w/2;y=y??g.h/2;const next=Math.max(1,Math.min(4,z)),ratio=next/viewerZoom;vx=x-(x-vx)*ratio;vy=y-(y-vy)*ratio;viewerZoom=next;paintViewer()}
function resetViewer(){viewerZoom=1;vx=vy=0;paintViewer()}
function chooseViewerTrace(key){viewerSelection=true;viewer.close();selectTrace(key);handle.focus({preventScroll:true})}
function openViewer(side){const pane=[left,right][side],im=imageFor(pane);if(!im)return;viewerSide=side;viewerTrigger=zoomButtons[side];viewerSelection=false;viewerImageKey=id+'|'+selectedTrace();viewer.querySelector('#viewer-title').textContent=pane.querySelector('.gap-label span').textContent;viewerClose.textContent=tr('CLOSE','關閉');viewer.querySelector('[data-zoom=out]').setAttribute('aria-label',tr('Zoom out','縮小'));viewer.querySelector('[data-zoom=in]').setAttribute('aria-label',tr('Zoom in','放大'));viewer.querySelector('[data-zoom=reset]').textContent=tr('FIT','適合視窗');viewer.querySelector('.viewer-help').textContent=tr('Pinch or use + / − to zoom. Drag to inspect.','雙指或使用 + / − 縮放，拖曳檢視。')+(id==='lair'&&side===0&&selectedTrace()==='field'?' '+tr('Select a numbered region to trace the real decision.','選取編號區域追蹤實際決策。'):'');viewerImage.alt=im.alt;viewerImage.src=im.getAttribute('src');viewerHotspots.replaceChildren();viewerTraces.replaceChildren();const canTrace=id==='lair';viewerTraces.hidden=!canTrace;if(canTrace){for(const key of traceKeys){const b=document.createElement('button');b.type='button';b.textContent=pair(traceNames[key]);b.setAttribute('aria-pressed',String(key===selectedTrace()));bindViewerControl(b,()=>chooseViewerTrace(key));viewerTraces.append(b)}if(side===0&&selectedTrace()==='field')for(const [i,key] of ['guide','map','floor'].entries()){const b=document.createElement('button');b.type='button';b.className='viewer-hotspot';b.dataset.annotation=key;b.textContent=String(i+1).padStart(2,'0');b.dataset.number=b.textContent;b.setAttribute('aria-label',pair(traceTitles[key]));bindViewerControl(b,()=>chooseViewerTrace(key));viewerHotspots.append(b)}}viewerFocus=null;viewer.showModal();resetViewer();viewerClose.focus()}
viewerImage.addEventListener('load',paintViewer);bindViewerControl(viewerClose,()=>viewer.close());viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});viewer.addEventListener('close',()=>{pointers.clear();gesture=null;viewport.dataset.panning='false';if(!viewerSelection&&viewerTrigger?.isConnected){const fallback=handle;(viewerTrigger.getClientRects().length?viewerTrigger:fallback).focus({preventScroll:true})}viewerSelection=false;viewerTrigger=null});bindViewerControl(viewer.querySelector('[data-zoom=in]'),()=>setViewerZoom(viewerZoom*1.5));bindViewerControl(viewer.querySelector('[data-zoom=out]'),()=>setViewerZoom(viewerZoom/1.5));bindViewerControl(viewer.querySelector('[data-zoom=reset]'),resetViewer);
function point(e){const r=viewport.getBoundingClientRect();return {x:e.clientX-r.x,y:e.clientY-r.y}}function gestureStart(){const a=[...pointers.values()];if(!a.length){gesture=null;viewport.dataset.panning='false';return}const m=a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}:a[0];gesture={m,d:a.length>1?Math.max(1,Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)):0,z:viewerZoom,x:vx,y:vy};viewport.dataset.panning='true'}
viewport.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button')||pointers.size>=2)return;pointers.set(e.pointerId,point(e));viewport.setPointerCapture(e.pointerId);gestureStart()});viewport.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!gesture)return;pointers.set(e.pointerId,point(e));const a=[...pointers.values()],m=a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2}:a[0],d=a.length>1?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0;viewerZoom=gesture.d?Math.max(1,Math.min(4,gesture.z*d/gesture.d)):gesture.z;const ratio=viewerZoom/gesture.z;vx=m.x-(gesture.m.x-gesture.x)*ratio;vy=m.y-(gesture.m.y-gesture.y)*ratio;paintViewer()});for(const type of ['pointerup','pointercancel','lostpointercapture'])viewport.addEventListener(type,e=>{if(pointers.delete(e.pointerId))gestureStart()});new ResizeObserver(()=>{if(viewer.open){pointers.clear();gesture=null;viewport.dataset.panning='false';paintViewer(true)}}).observe(viewport);
function syncViewer(){syncZoomButtons();if(viewer.open&&(viewerImageKey!==id+'|'+selectedTrace()||!stage.getClientRects().length))viewer.close()}

function prepareEvidence(side){if(id==='lair'){if(tracePairs[selectedTrace()]){cancelReset();noteSelection(selectedTrace());return $('comparison')}if(side===0||side===2){cancelReset();noteSelection(side===0?'guide':'map');return $('comparison')}lairMode=0;archive.open=true;window.refreshEvidence();return $('case-lair').querySelector('.case-photo')}if(id==='urmart'){if(side===2&&traceSelection.has(id)){selectTrace(traceSelection.get(id));return commerce.querySelector(traceSelection.get(id)>=2?'.case-metrics':'.context-path')}commerceStep=side===0?0:2;if(side===1){metricChoice=0;renderMetrics(commerce);window.refreshEvidence()}renderCommercePath();return commerce.querySelector(side===0?'.context-path':'.case-metrics')}if(id in flowState){flowState[id]=side===2?(traceSelection.get(id)??1):side===0?0:2;renderFlow($('case-'+id),id);window.refreshEvidence();return $('case-'+id).querySelector('.flow')}}
function noteSelection(key){const b=document.querySelector('button[data-note="'+key+'"]');if(b.getAttribute('aria-pressed')==='true'){if(view!=='pair')$('view-toggle').click();return}view='pair';b.click()}
function follow(e,side){if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.currentTarget.hidden)return;const destination=prepareEvidence(side),a=e.currentTarget;if(activeRoute===a.hash.slice(1)&&destination){e.preventDefault();e.stopPropagation();destination.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});const control=destination.querySelector('button[aria-pressed=true],button,a');if(control)control.focus({preventScroll:true})}}
left.querySelector('a').addEventListener('click',e=>follow(e,0));right.querySelector('a').addEventListener('click',e=>follow(e,1));note.querySelector('a').addEventListener('click',e=>follow(e,2));
handle.addEventListener('click',()=>animate(target?0:1));addEventListener('resize',()=>{paint();syncViewer()});reduce.addEventListener('change',()=>{stopMotion();velocity=0;fraction=target;paint()});document.addEventListener('click',e=>{const control=e.target.closest('.flow button,.metric-button,.context-path button');if(!control||!activeRoute.startsWith('case-'))return;const key=activeRoute.slice(5);if(key in flowState)traceSelection.set(key,flowState[key]);else if(key==='urmart')traceSelection.set(key,control.matches('.metric-button')?(metricChoice?3:2):commerceStep);syncEvidencePrinciple(traceSelection.get(key));render()});
// The index is a trace through documented design choices, not a progress meter.
// Each destination opens its actual corresponding state where a source exists.
const principles=[
 {key:'handoff',title:['Connect digital and physical','連接數位與實體'],entries:[
 ['case-lair','field',['L’AiR AI Guide','L’AiR AI Guide'],['Kiosk-to-mobile hand-off and real public deployment.','導覽機與手機接續及實際公共場域部署。']],
 ['case-space',0,['L’AiR SPACE','L’AiR SPACE'],['Floor plans establish the spatial context for venue workflows.','平面圖建立場館流程的空間脈絡。']],
 ['case-physical',2,['Physical Interactions','實體互動'],['A synchronized spectator display connects the VR experience to its surroundings.','同步的旁觀者螢幕將 VR 體驗連接至周圍場域。']]]},
 {key:'constraints',title:['Design within constraints','在限制內設計'],entries:[
 ['case-lair','map',['L’AiR AI Guide','L’AiR AI Guide'],['The original drafts document a change in map priority.','原始設計稿記錄地圖優先順序的變更。']],
 ['study','map',['Decision Lab','決策實驗室'],['Compare the actual map layout decision in original iterations.','比較原始迭代中實際的地圖版面決策。']],
 ['docduck',null,['DocDuck','DocDuck'],['The illustrative alternative changes only the district, preserving day and time.','示意替代方案只變更行政區，保留日期與時段。']]]},
 {key:'evidence',title:['Make decisions visible','讓決策可見'],entries:[
 ['case-lair','guide',['L’AiR AI Guide','L’AiR AI Guide'],['Trace the guide relocation across two documented drafts.','透過兩份原始設計稿追蹤數位人位置變更。']],
 ['study','guide',['Decision Lab','決策實驗室'],['Inspect the marked comparison at source level.','在原始設計稿檢視有標記的比較。']],
 ['case-research',2,['Research in Practice','研究實踐'],['Documented synthesis and asynchronous delivery make research available to collaborators.','綜整與非同步交付讓研究可供協作者使用。']]]},
 {key:'outcomes',title:['Connect work to outcomes','連接設計與成果'],entries:[
 ['case-research',1,['Research in Practice','研究實踐'],['Transcript cleaning and coding are documented steps toward synthesis.','逐字稿清洗與編碼是已記錄的綜整步驟。']],
 ['case-urmart',2,['UrMart','UrMart'],['The blog redesign has reported conversion results, with no complete funnel data.','部落格改版有記載的轉換成果，但沒有完整漏斗資料。']]]},
 {key:'feedback',title:['Design meaningful feedback','設計有意義的回饋'],entries:[
 ['case-physical',1,['Physical Interactions','實體互動'],['Documented controller task panels and onboarding communicate what to do.','已記錄的手把任務面板與引導傳達操作方式。']],
 ['quit',null,['I Quit!','我不幹了！'],['The illustrative ink mark acknowledges an action and can be undone.','示意印記回應操作，並可復原。']],
 ['docduck',null,['DocDuck','DocDuck'],['The sample no-result state explains the alternative and retains other constraints.','示意無結果狀態解釋替代方案並保留其他條件。']]]}
];
const ribbon=document.createElement('details');ribbon.className='principle-trace';ribbon.innerHTML='<summary></summary><div class="principle-choices" role="group"></div><p class="principle-origin"></p><button class="principle-source" type="button"></button><p class="principle-caveat"></p><div class="principle-destinations"></div>';
let activePrinciple='',principleRenderKey='';
const principleChoices=ribbon.querySelector('.principle-choices'),principleLinks=ribbon.querySelector('.principle-destinations'),principleSource=ribbon.querySelector('.principle-source');
const decisionPrinciple=document.createElement('button');decisionPrinciple.type='button';decisionPrinciple.className='decision-principle';decisionPrinciple.hidden=true;note.append(decisionPrinciple);
function principleFor(context,trace){return principles.find(p=>p.entries.some(e=>e[0]===context&&e[1]===trace))}
function syncEvidencePrinciple(key){const p=principleFor('case-'+id,key);if(p)activePrinciple=p.key;else activePrinciple=''}
function syncDecisionPrinciple(){const p=principleFor('case-'+id,selectedTrace());decisionPrinciple.hidden=!p;decisionPrinciple.textContent=p?pair(p.title)+' ↘':'';decisionPrinciple.onclick=p?()=>{activePrinciple=p.key;renderPrinciples();ribbon.querySelector('summary').focus({preventScroll:true});setThreadOpen(true,true)}:null}

function principleContext(){return activeRoute==='work'?'case-'+id:activeRoute}
function prepareCaseTrace(key,trace){traceSelection.set(key,trace);openByCase.set(key,1);if(id===key&&activeRoute!=='case-'+key){stopMotion();releaseDrag();velocity=0;target=fraction=1}}
function preparePrinciple(entry){const [route,trace]=entry;if(route==='docduck'){search='empty';alternative=activePrinciple==='constraints';renderSearch();return}if(route==='study'){cancelReset();noteSelection(trace);return}if(!route.startsWith('case-'))return;const key=route.slice(5);if(trace===null)return;prepareCaseTrace(key,trace);if(key in flowState){flowState[key]=trace;renderFlow($('case-'+key),key)}else if(key==='urmart'){if(trace===3)metricChoice=1;else{metricChoice=0;commerceStep=trace}renderMetrics(commerce);renderCommercePath()}window.refreshEvidence()}
function renderPrinciples(){const context=principleContext();syncThreadContext(context);syncFeatherThread();if(activeRoute==='work'){ribbon.hidden=true;return}const available=principles.filter(p=>p.entries.some(e=>e[0]===context));if(!available.length){ribbon.hidden=true;return}ribbon.hidden=false;const destination=activeRoute==='work'?directory.parentElement:activeRoute.startsWith('case-')?$(activeRoute):$(activeRoute);if(ribbon.parentElement!==destination){if(activeRoute==='work')directory.after(ribbon);else if(activeRoute.startsWith('case-'))$(activeRoute).querySelector('.case-detail').after(ribbon);else destination.append(ribbon)}
 const selected=available.find(p=>p.key===activePrinciple)||available[0];const source=selected.entries.find(e=>e[0]===context),key=context+'|'+lang+'|'+selected.key+'|'+activePrinciple;
 ribbon.querySelector('summary').textContent=activePrinciple?pair(selected.title)+tr(' · Related decisions',' · 相關決策'):tr('Related design decisions','相關設計決策');
 if(principleRenderKey===key){syncThreadPrevious(context,selected);refreshFeatherPreview();return}principleRenderKey=key;
 principleChoices.setAttribute('aria-label',tr('Choose a design principle','選擇設計原則'));principleChoices.replaceChildren();
 for(const p of available){const b=document.createElement('button');b.type='button';b.dataset.principle=p.key;b.setAttribute('aria-pressed',String(p.key===activePrinciple));b.textContent=pair(p.title);b.addEventListener('click',()=>{activePrinciple=p.key;const entry=p.entries.find(e=>e[0]===context);if(entry&&entry[1]!==null){if(context==='study')preparePrinciple(entry);else if(context.startsWith('case-')){if(selectedTrace()!==entry[1])selectTrace(entry[1]);else if(!target)animate(1)}}renderPrinciples();principleChoices.querySelector('[data-principle="'+p.key+'"]').focus({preventScroll:true})});principleChoices.append(b)}
 ribbon.querySelector('.principle-origin').textContent=pair(source[3]);principleSource.hidden=source[1]===null;principleSource.textContent=tr('RETURN TO SOURCE ↑','返回原始證據 ↑');principleSource.onclick=()=>{if(context==='study'){preparePrinciple(source);$('comparison').scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});document.querySelector('button[data-note="'+source[1]+'"]').focus({preventScroll:true})}else{selectTrace(source[1]);stage.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});handle.focus({preventScroll:true})}};ribbon.querySelector('.principle-caveat').textContent=tr('Editorial connection between separate works. Follow the documented evidence, not a claim of causality.','不同作品之間的編輯性關聯。追蹤已記錄的證據，不代表作品之間存在因果關係。');
 principleLinks.replaceChildren();for(const entry of selected.entries.filter(e=>e[0]!==context)){const a=document.createElement('a');a.href='#'+entry[0];a.dataset.principleTarget=entry[0];a.dataset.featherTarget=entry[0];const title=document.createElement('strong'),small=document.createElement('small');title.textContent=pair(entry[2])+' ↗';small.textContent=pair(entry[3]);a.append(title,small);a.addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;followThread(selected,source,entry,a.classList.contains('thread-previous'))});principleLinks.append(a)}
 syncThreadPrevious(context,selected);refreshFeatherPreview();
}

// The stamp sheet is an illustrative, reversible placement surface. Slots preserve
// position on resize and keep each imprint readable, rather than overlapping them.
const stampSheet=$('stamps'),stampSlots=[];let stampSlot=0;
const stampHelp=document.createElement('p');stampHelp.className='stamp-instruction';stampHelp.id='stamp-placement-help';stampSheet.before(stampHelp);stampSheet.tabIndex=0;stampSheet.setAttribute('role','group');stampSheet.setAttribute('aria-describedby',stampHelp.id);
const priorRenderStamps=renderStamps,priorRenderSearch=renderSearch;
function slotXY(slot){return [(slot%4+.5)*25,(Math.floor(slot/4)+.5)*50]}
function stampPreview(){const [x,y]=slotXY(stampSlot);stampSheet.style.setProperty('--slot-x',x+'%');stampSheet.style.setProperty('--slot-y',y+'%');stampSheet.dataset.occupied=String(stampSlots.includes(stampSlot));stampSheet.setAttribute('aria-label',tr('Stamp card; position ','印章卡；位置 ')+(stampSlot+1)+' / 8');stampHelp.textContent=tr('Choose a position on the sheet, or use arrow keys and Enter. Each mark can be undone.','點選卡片位置蓋章，或使用方向鍵和 Enter。每個印記都可復原。')}
renderStamps=function(msg){priorRenderStamps(msg);[...stampSheet.querySelectorAll('span')].forEach((e,i)=>{const [x,y]=slotXY(stampSlots[i]??i);e.dataset.slot=String(stampSlots[i]??i);e.style.setProperty('--stamp-x',x+'%');e.style.setProperty('--stamp-y',y+'%')});stampPreview()};
renderSearch=function(){priorRenderSearch();if(alternative&&search==='empty')$('district-status').textContent=tr('ZHONGSHAN → DATONG / ONLY CHANGE','中山區 → 大同區 / 唯一變更')};
function slotAt(e){const r=stampSheet.getBoundingClientRect();return Math.max(0,Math.min(3,Math.floor((e.clientX-r.x)/Math.max(1,r.width)*4)))+4*Math.max(0,Math.min(1,Math.floor((e.clientY-r.y)/Math.max(1,r.height)*2)))}
function placeStamp(){if(stampSlots.includes(stampSlot)){renderStamps(tr('POSITION ALREADY MARKED. CHOOSE AN EMPTY POSITION.','此位置已有印記。請選擇空白位置。'));return}$('stamp-add').click()}
$('stamp-add').addEventListener('click',()=>{if(stamps>=8)return;if(stampSlots.includes(stampSlot))stampSlot=Array.from({length:8},(_,i)=>i).find(i=>!stampSlots.includes(i));stampSlots.push(stampSlot)},true);
$('stamp-undo').addEventListener('click',()=>{if(stamps>0)stampSlot=stampSlots.pop()??0},true);
$('stamp-clear').addEventListener('click',()=>{stampSlots.length=0;stampSlot=0},true);
stampSheet.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){stampSlot=slotAt(e);stampSheet.dataset.preview='true';stampPreview()}});
stampSheet.addEventListener('pointerleave',()=>{stampSheet.dataset.preview='false'});
stampSheet.addEventListener('click',e=>{stampSlot=slotAt(e);stampSheet.focus({preventScroll:true});stampPreview();placeStamp()});
stampSheet.addEventListener('keydown',e=>{const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[e.key];if(step!==undefined){e.preventDefault();stampSlot=(stampSlot+step+8)%8;stampPreview()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();placeStamp()}});
renderStamps();renderSearch();

// The thread is one disclosure, not a second permanent navigation system.
const featherThread=document.createElement('div');featherThread.className='feather-thread';
const atlasPreview=document.createElement('p'),atlasBranches=document.createElement('div'),threadBody=document.createElement('div');atlasPreview.className='sr';atlasBranches.className='atlas-branches';atlasBranches.hidden=true;threadBody.className='thread-body';
const origin=ribbon.querySelector('.principle-origin'),caveat=ribbon.querySelector('.principle-caveat');
let threadTrail=[],pendingThread=null,lastThreadRoute='',lastThreadContext='';const journey=document.createElement('p');journey.className='thread-journey';journey.hidden=true;
featherThread.append(journey,principleChoices,origin,principleSource,atlasBranches,caveat,atlasPreview);threadBody.append(featherThread);ribbon.append(threadBody);
const atlasSvg=svgNode('svg',{'aria-hidden':'true',focusable:'false'});atlasBranches.append(atlasSvg,principleLinks);let atlasFrame=0;
let threadProgress=0,threadSpeed=0,threadGoal=0,threadFrame=0,threadTime=0,threadTravel=null;
function followThread(principle,source,destination,back=false){let key=principle.key,entry=destination;if(back&&threadTrail.length){const last=threadTrail.pop();key=last.key;entry=last.source}else{threadTrail.push({key,source,destination});}pendingThread={route:entry[0],key};activePrinciple=key;preparePrinciple(entry)}
function syncThreadContext(context){if(lastThreadRoute===activeRoute&&lastThreadContext===context)return;const first=!lastThreadRoute;lastThreadRoute=activeRoute;lastThreadContext=context;if(pendingThread&&pendingThread.route===activeRoute){activePrinciple=pendingThread.key;pendingThread=null;return}if(!first){pendingThread=null;threadTrail=[];if(threadFrame)cancelAnimationFrame(threadFrame);threadFrame=0;threadGoal=threadProgress=threadSpeed=0;threadTravel=null;ribbon.open=false;threadBody.inert=true;ribbon.querySelector('summary').setAttribute('aria-expanded','false');paintThread()}}
function syncThreadPrevious(context,selected){
 const previous=threadTrail.at(-1),valid=!!previous&&previous.destination[0]===context;
 journey.hidden=!valid;journey.textContent=valid?[...threadTrail.map(x=>pair(x.source[2])),pair(previous.destination[2])].join('  /  '):'';
 // Returning is a property of the journey, not of the currently chosen topic.
 // Reuse the related destination when it exists; add a return only if absent.
 let retainedReturn=principleLinks.querySelector('a[data-return-only]');
 let backLink=null;
 for(const link of principleLinks.querySelectorAll('a:not([data-return-only])')){
  const entry=selected.entries.find(e=>e[0]===link.dataset.principleTarget),back=valid&&entry?.[0]===previous.source[0];
  link.classList.toggle('thread-previous',back);
  if(entry){const shown=back?previous.source:entry;link.querySelector('strong').textContent=(back?tr('Return to ','返回 '):'')+pair(shown[2])+(back?' ↖':' ↗');link.querySelector('small').textContent=pair(shown[3])}
  if(back)backLink=link;
 }
 if(valid&&!backLink){
  const a=retainedReturn||document.createElement('a');if(!retainedReturn){a.innerHTML='<strong></strong><small></small>';principleLinks.prepend(a)}a.href='#'+previous.source[0];a.className='thread-previous';a.dataset.returnOnly='true';a.dataset.principleTarget=previous.source[0];a.dataset.featherTarget=previous.source[0];a.querySelector('strong').textContent=tr('Return to ','返回 ')+pair(previous.source[2])+' ↖';a.querySelector('small').textContent=pair(previous.source[3]);
  a.onclick=e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;followThread(selected,previous.destination,previous.source,true)};
 }else if(retainedReturn)retainedReturn.remove();
 // A journey with a return path remains usable even when its current topic has no active match.
 if(valid)atlasBranches.hidden=false;queueAtlas();
}
function threadDestination(){const summary=ribbon.querySelector('summary'),header=document.querySelector('.rail'),top=summary.getBoundingClientRect().top+scrollY-(header?.getBoundingClientRect().height||0)-12;return Math.max(0,Math.min(top,document.documentElement.scrollHeight-innerHeight))}
function stopThreadTravel(){threadTravel=null}
for(const type of ['wheel','touchstart','pointerdown','keydown'])addEventListener(type,stopThreadTravel,{passive:true,capture:true});
function paintThread(){const p=threadProgress;threadBody.style.setProperty('--thread-ink',Math.max(0,Math.min(1,(p-.12)/.88)));threadBody.style.height=p>=.998?'auto':(featherThread.getBoundingClientRect().height*p)+'px';threadBody.style.opacity=String(Math.min(1,p*2));threadBody.inert=!threadGoal||p<.998;queueAtlas();if(threadTravel){if(activeRoute!==threadTravel.route||ribbon.hidden){stopThreadTravel();return}const y=threadTravel.start+(threadDestination()-threadTravel.start)*threadTravel.progress;scrollTo({top:y,behavior:'instant'})}}
function finishThread(){threadProgress=threadGoal;threadSpeed=0;if(threadTravel)threadTravel.progress=1;paintThread();stopThreadTravel();if(!threadGoal)ribbon.open=false;threadBody.inert=!threadGoal}
function setThreadOpen(open,follow=false){threadGoal=Number(open);if(open)ribbon.open=true;else if(threadBody.contains(document.activeElement))ribbon.querySelector('summary').focus({preventScroll:true});if(follow&&open)threadTravel={start:scrollY,progress:0,speed:0,route:activeRoute};else stopThreadTravel();ribbon.querySelector('summary').setAttribute('aria-expanded',String(open));if(threadFrame)cancelAnimationFrame(threadFrame);threadFrame=0;if(reduce.matches){finishThread();return}threadTime=performance.now();const tick=now=>{threadFrame=0;const dt=Math.max(.001,Math.min(.064,(now-threadTime)/1000));[threadProgress,threadSpeed]=springSample(threadProgress,threadSpeed,threadGoal,dt);if(threadTravel)[threadTravel.progress,threadTravel.speed]=springSample(threadTravel.progress,threadTravel.speed,1,dt);threadTime=now;const settled=Math.abs(threadProgress-threadGoal)<.002&&Math.abs(threadSpeed)<.035&&(!threadTravel||(1-threadTravel.progress<.002&&Math.abs(threadTravel.speed)<.035));if(settled){finishThread();return}paintThread();threadFrame=requestAnimationFrame(tick)};paintThread();threadFrame=requestAnimationFrame(tick)}
ribbon.querySelector('summary').addEventListener('click',e=>{e.preventDefault();setThreadOpen(!threadGoal)});ribbon.querySelector('summary').setAttribute('aria-expanded','false');threadBody.inert=true;
reduce.addEventListener('change',()=>{if(reduce.matches){if(threadFrame)cancelAnimationFrame(threadFrame);threadFrame=0;finishThread()}});
const atlasShaft=svgNode('path',{pathLength:1}),atlasPaths=new Map();atlasSvg.append(atlasShaft);
function drawAtlas(){atlasFrame=0;if(atlasBranches.hidden||!atlasBranches.getClientRects().length)return;const box=atlasBranches.getBoundingClientRect();if(!box.width||!box.height)return;atlasSvg.setAttribute('viewBox','0 0 '+box.width+' '+box.height);const links=[...principleLinks.querySelectorAll('a')],keep=new Set();const ends=links.map(a=>{const r=a.getBoundingClientRect();return [r.left-box.left,r.top-box.top+r.height/2]});atlasShaft.setAttribute('d','M 7 0 Q 3 '+box.height*.45+' 12 '+Math.max(0,(ends.at(-1)?.[1]||0)));for(let i=0;i<ends.length;i++){const [x,y]=ends[i],start=Math.max(0,y-18),link=links[i],key=link.dataset.principleTarget;keep.add(key);let path=atlasPaths.get(key);if(!path){path=svgNode('path',{pathLength:1});atlasPaths.set(key,path);atlasSvg.append(path)}path.setAttribute('d','M 8 '+start+' Q 11 '+y+' '+(x-2)+' '+y);path.dataset.preview=String(link.dataset.relatedPreview==='true');path.dataset.return=String(link.classList.contains('thread-previous'))}for(const [key,path] of atlasPaths)if(!keep.has(key)){path.remove();atlasPaths.delete(key)}}
function queueAtlas(){if(!atlasFrame)atlasFrame=requestAnimationFrame(drawAtlas)}
new ResizeObserver(queueAtlas).observe(atlasBranches);
function syncFeatherThread(){
 const context=principleContext(),p=principles.find(x=>x.key===activePrinciple&&x.entries.some(e=>e[0]===context));
 for(const barb of glyph.querySelectorAll('[data-branch]'))barb.dataset.active=String(!!p&&barb.dataset.branch===p.key);
 for(const cell of directory.querySelectorAll('.case-choice')){const link=cell.querySelector('.connection');cell.dataset.connected=String(!!p&&p.entries.some(e=>e[0]===link.hash.slice(1)&&e[0]!==context))}
 atlasBranches.hidden=!p;queueAtlas();
}
// Hover and keyboard focus reveal the same relationship without committing a decision.
let previewPointer=null,previewFocus=null,previewContext='';
const previewSelector='[data-annotation],[data-trace],[data-evidence-node],button[data-note],button[data-principle],[data-feather-target],[data-principle-target]';
function previewControl(node){const control=node?.closest?.(previewSelector);return control?.isConnected&&control.getClientRects().length&&!control.closest('[hidden]')?control:null}
function refreshFeatherPreview(){const context=principleContext();if(previewContext!==context){previewContext=context;previewPointer=previewFocus=null}
 const control=previewControl(previewPointer)||previewControl(previewFocus),d=control?.dataset||{};let p=null,destination=d.featherTarget||d.principleTarget||'';
 if(destination){const back=control?.classList.contains('thread-previous')&&threadTrail.at(-1);p=principles.find(x=>x.key===(back?back.key:activePrinciple)&&x.entries.some(e=>e[0]===destination))}
 else if(d.principle)p=principles.find(x=>x.key===d.principle);
 else if(context==='study'&&d.note)p=principleFor('study',d.note);
 else if(context.startsWith('case-')){const raw=d.annotation??d.trace??d.evidenceNode;const trace=raw===undefined?undefined:context==='case-lair'?raw:Number(raw);if(trace!==undefined)p=principleFor(context,trace)}
 const isRelated=route=>!!p&&route!==context&&(destination?destination===route:p.entries.some(e=>e[0]===route));
 for(const barb of glyph.querySelectorAll('[data-branch]'))barb.dataset.previewBranch=String(!!p&&barb.dataset.branch===p.key);
 for(const cell of directory.querySelectorAll('.case-choice'))cell.dataset.relatedPreview=String(isRelated(cell.querySelector('.connection').hash.slice(1)));
 for(const link of document.querySelectorAll('[data-feather-target],[data-principle-target]'))link.dataset.relatedPreview=String(isRelated(link.hash.slice(1)));
 const committed=principles.find(x=>x.key===activePrinciple&&x.entries.some(e=>e[0]===context));const previewText=p?(destination?pair(p.entries.find(e=>e[0]===destination)?.[3]||p.title):pair(p.title)+' / '+p.entries.filter(e=>e[0]!==context).map(e=>pair(e[2])).join(' · ')):committed?pair(committed.entries.find(e=>e[0]===context)[3]):tr('Choose a principle or inspect a marked decision to connect evidence.','選擇設計原則或檢視標記，連接相關證據。');if(atlasPreview.textContent!==previewText)atlasPreview.textContent=previewText;queueAtlas();
}
// Only physical pointer movement may take over from keyboard focus. Layout-induced pointerover events must not change the preview.
let previewMouseX,previewMouseY;
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(e.clientX===previewMouseX&&e.clientY===previewMouseY)return;previewMouseX=e.clientX;previewMouseY=e.clientY;const control=previewControl(e.target);if(control!==previewPointer){previewPointer=control;refreshFeatherPreview()}});
document.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse'||e.relatedTarget!==null)return;previewMouseX=previewMouseY=undefined;if(previewPointer){previewPointer=null;refreshFeatherPreview()}});
document.addEventListener('focusin',e=>{previewPointer=null;previewFocus=previewControl(e.target);refreshFeatherPreview()});
document.addEventListener('focusout',e=>{if(previewFocus&&!previewFocus.contains(e.relatedTarget)){previewFocus=null;refreshFeatherPreview()}});
// Explicit user actions in independent workspaces feed the same navigation state.
// Do not change another product's data, fabricate a stamp, or count a preview as reading.
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(activeRoute==='study'&&(e.target.closest('.draft')||b?.matches('[data-note],[data-version]'))){const p=principleFor('study',$('comparison').dataset.note);activePrinciple=p?.key||'';renderPrinciples()}
 else if(activeRoute==='docduck'&&b?.matches('#duck-alternate,[data-search],#duck-why')){activePrinciple=b.id==='duck-alternate'?'constraints':b.id==='duck-why'?'constraints':'feedback';renderPrinciples()}
 else if(activeRoute==='quit'&&(e.target.closest('#stamps')||b?.matches('#stamp-add,#stamp-undo,#stamp-clear,[data-mood]'))){activePrinciple='feedback';renderPrinciples()}
});
stampSheet.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){activePrinciple='feedback';renderPrinciples()}});
// The field photograph is the single entry into the actual field-record state.
$('field-evidence').addEventListener('click',e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;prepareCaseTrace('lair','field');lairMode=0;window.refreshEvidence()});
// Keep visual and keyboard order identical when the proof becomes one column.
const proofGrid=$('study').querySelector('.proof'),proofAside=proofGrid.querySelector('.margin-note'),proofMain=proofGrid.querySelector('.proof-left'),proofStacked=matchMedia('(max-width:1150px)');
function placeProofAside(){const first=proofStacked.matches?proofAside:proofMain;if(proofGrid.firstElementChild===first)return;const focused=document.activeElement;proofGrid.prepend(first);if(focused?.isConnected&&focused!==document.activeElement)focused.focus({preventScroll:true});requestAnimationFrame(()=>{if(activeRoute==='study')drawInk()})}
proofStacked.addEventListener('change',placeProofAside);placeProofAside();
// Matched source-pixel close reading: the same decision, not a reconstruction.
const closeReading=document.createElement('details');closeReading.className='close-reading';closeReading.hidden=true;
closeReading.innerHTML='<summary><span></span><b aria-hidden="true">+</b></summary><div class="close-reading-content"><p class="close-reading-caption"></p><div class="close-reading-pair"></div></div>';
$('study').querySelector('.compare-controls').after(closeReading);
const closeSummary=closeReading.querySelector('summary'),closePair=closeReading.querySelector('.close-reading-pair');
const closeFigures=[0,1].map(()=>{const fig=document.createElement('figure'),label=document.createElement('figcaption'),svg=svgNode('svg',{role:'img'}),image=svgNode('image',{}),mark=svgNode('rect',{fill:'none',stroke:'#eb705c','stroke-width':2,'vector-effect':'non-scaling-stroke',rx:2});svg.append(image,mark);fig.append(label,svg);closePair.append(fig);return {label,svg,image,mark}});
// One camera, two original drafts. Origins are independent; scale and movement are linked.
const closeCaption=closeReading.querySelector('.close-reading-caption'),cameraTools=document.createElement('div');cameraTools.className='close-reading-tools';cameraTools.innerHTML='<label><span></span><input type="range" min="100" max="300" step="5" value="100"><output>1.00×</output></label><button type="button"></button>';closeCaption.after(cameraTools);
const cameraStatus=document.createElement('p');cameraStatus.className='close-reading-status';cameraStatus.id='inspection-status';cameraStatus.setAttribute('role','status');cameraTools.after(cameraStatus);
const cameraRange=cameraTools.querySelector('input'),cameraReset=cameraTools.querySelector('button'),cameraOutput=cameraTools.querySelector('output');closeCaption.id='inspection-help';const cameraKeys=document.createElement('span');cameraKeys.className='sr';cameraKeys.id='inspection-keys';closeCaption.after(cameraKeys);
const inspectionStates=new Map(),inspectionPointers=new Map();let inspectionKey='',camera=null,cameraGesture=null,cameraPoint=null,cameraLimited=false;
function inspectionReticle(){const g=svgNode('g',{class:'inspection-reticle','aria-hidden':'true'});for(const [stroke,width] of [['#382f29',3.5],['#fffdf9',1.5]])g.append(svgNode('path',{d:'M -10 0 H -3 M 3 0 H 10 M 0 -10 V -3 M 0 3 V 10',fill:'none',stroke,'stroke-width':width,'stroke-linecap':'round','vector-effect':'non-scaling-stroke'}));return g}
const overviews=[$('compare-old'),$('compare-new')].map(im=>{const svg=svgNode('svg',{class:'inspection-overview',role:'group',preserveAspectRatio:'xMidYMid meet'}),edge=svgNode('rect',{fill:'none',stroke:'#382f29','stroke-width':3,'vector-effect':'non-scaling-stroke'}),windowMark=svgNode('rect',{fill:'none',stroke:'#fffdf9','stroke-width':1.5,'stroke-dasharray':'5 3','vector-effect':'non-scaling-stroke'}),point=inspectionReticle();windowMark.classList.add('inspection-window');windowMark.setAttribute('tabindex','0');windowMark.setAttribute('role','button');windowMark.setAttribute('aria-describedby','inspection-help inspection-keys');svg.dataset.side=String(im.id==='compare-old'?0:1);svg.append(edge,windowMark,point);im.parentElement.append(svg);svg.setAttribute('hidden','');return {svg,edge,windowMark,point}});
for(const [i,f] of closeFigures.entries()){f.reticle=inspectionReticle();f.svg.append(f.reticle);f.svg.classList.add('close-inspect');f.svg.setAttribute('tabindex','0');f.svg.setAttribute('role','group');f.svg.setAttribute('aria-describedby','inspection-help inspection-keys');f.svg.dataset.side=String(i)}
function inspectionVisible(){return !!camera&&!closeReading.hidden&&closeReading.open&&activeRoute==='study'}
function inspectionBoxes(){const w=camera.w/camera.z,h=camera.h/camera.z;return camera.origins.map(o=>({x:o.x+(camera.w-w)/2+camera.dx,y:o.y+(camera.h-h)/2+camera.dy,w,h,iw:o.iw,ih:o.ih}))}
function constrainCamera(){const boxes=inspectionBoxes(),x0=Math.max(...boxes.map(b=>camera.dx-b.x)),x1=Math.min(...boxes.map(b=>camera.dx+b.iw-b.w-b.x)),y0=Math.max(...boxes.map(b=>camera.dy-b.y)),y1=Math.min(...boxes.map(b=>camera.dy+b.ih-b.h-b.y)),dx=camera.dx,dy=camera.dy;camera.dx=Math.max(x0,Math.min(x1,dx));camera.dy=Math.max(y0,Math.min(y1,dy));cameraLimited=Math.abs(dx-camera.dx)>.01||Math.abs(dy-camera.dy)>.01}
function cameraChanged(){return !!camera&&(Math.abs(camera.z-1)>.0001||Math.abs(camera.dx)>.01||Math.abs(camera.dy)>.01)}
function inspectionMessage(){cameraStatus.dataset.limited=String(!!cameraLimited);const focus=document.activeElement,keyboardHint=focus?.matches('.close-inspect:focus-visible,.inspection-window:focus-visible');const message=cameraLimited==='zoom'?tr('Zoom limit reached · both views retain the same scale.','已達縮放限制 · 兩份檢視維持相同比例。'):cameraLimited?tr('Source edge reached · both views stay linked.','已達原稿邊界 · 兩份檢視維持同步。'):keyboardHint?tr('Arrow keys move · +/− zoom · Home resets · Enter opens a frame.','方向鍵移動 · +/− 縮放 · Home 重設 · Enter 開啟檢視框。'):cameraChanged()?tr('Linked view · dashed frames above show the current regions.','同步檢視 · 上方虛線框標示目前區域。'):tr('At the selected decision · 1× relative to the initial detail.','位於選取的設計決策 · 初始細節比例 1×。');if(cameraStatus.textContent!==message)cameraStatus.textContent=message}
function paintInspection(){const visible=inspectionVisible();for(const o of overviews)o.svg.toggleAttribute('hidden',!visible);if(!visible)return;const boxes=inspectionBoxes();closePair.dataset.point=String(!!cameraPoint);closePair.dataset.dragging=String(!!cameraGesture);cameraRange.value=String(Math.round(camera.z*100));cameraRange.setAttribute('aria-valuetext',camera.z.toFixed(2)+'×');cameraOutput.value=camera.z.toFixed(2)+'×';cameraReset.disabled=!cameraChanged();for(let i=0;i<2;i++){const f=closeFigures[i],o=overviews[i],b=boxes[i];f.svg.setAttribute('viewBox',[b.x,b.y,b.w,b.h].join(' '));o.svg.setAttribute('viewBox',[0,0,b.iw,b.ih].join(' '));for(const mark of [o.edge,o.windowMark])for(const [key,value] of Object.entries({x:b.x,y:b.y,width:b.w,height:b.h}))mark.setAttribute(key,value);if(cameraPoint){const x=b.x+b.w*cameraPoint.u,y=b.y+b.h*cameraPoint.v;for(const [g,svg] of [[f.reticle,f.svg],[o.point,o.svg]]){const scale=svg.getScreenCTM()?.a||1;g.setAttribute('transform',`translate(${x} ${y}) scale(${1/Math.max(.001,scale)})`);g.style.display='inline'}}else for(const g of [f.reticle,o.point])g.style.display='none'}}
function stopInspection(){const captures=[...inspectionPointers.entries()];inspectionPointers.clear();cameraGesture=null;cameraPoint=null;for(const [p,v] of captures)if(v.owner.hasPointerCapture(p))v.owner.releasePointerCapture(p);closePair.dataset.dragging='false';closePair.dataset.point='false';paintInspection()}
function setInspectionPoint(svg,x,y){const m=svg.getScreenCTM();if(!m)return null;const p=new DOMPoint(x,y).matrixTransform(m.inverse()),b=inspectionBoxes()[Number(svg.dataset.side)];return {u:Math.max(0,Math.min(1,(p.x-b.x)/b.w)),v:Math.max(0,Math.min(1,(p.y-b.y)/b.h))}}
function cameraZoom(z,u=.5,v=.5){if(!camera)return;const oldW=camera.w/camera.z,oldH=camera.h/camera.z;camera.z=Math.max(1,Math.min(3,z));camera.dx+=(oldW-camera.w/camera.z)*(u-.5);camera.dy+=(oldH-camera.h/camera.z)*(v-.5);constrainCamera();if(camera.z!==z&&!cameraLimited)cameraLimited='zoom';paintInspection()}
function resetInspection(){if(!camera)return;stopInspection();Object.assign(camera,{z:1,dx:0,dy:0});cameraLimited=false;paintInspection();inspectionMessage()}
function startCameraGesture(){const pts=[...inspectionPointers.values()],a=pts[0];if(!a){cameraGesture=null;return}const b=pts[1],same=b&&a.svg===b.svg,mid=same?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a,anchor=setInspectionPoint(a.svg,mid.x,mid.y)||{u:.5,v:.5};cameraGesture={svg:a.svg,kind:a.kind,x:mid.x,y:mid.y,dx:camera.dx,dy:camera.dy,z:camera.z,dist:same?Math.max(8,Math.hypot(a.x-b.x,a.y-b.y)):0,anchor,scale:a.svg.getScreenCTM()?.a||1};cameraPoint=anchor;paintInspection()}
function moveInspection(){if(!cameraGesture)return;const g=cameraGesture,pts=[...inspectionPointers.values()],a=pts[0],b=pts[1],pinch=g.dist&&b&&a.svg===b.svg,mid=pinch?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a;camera.z=g.z;camera.dx=g.dx;camera.dy=g.dy;const desiredZoom=pinch?g.z*Math.hypot(a.x-b.x,a.y-b.y)/g.dist:g.z;if(pinch){camera.z=Math.max(1,Math.min(3,desiredZoom));camera.dx+=(camera.w/g.z-camera.w/camera.z)*(g.anchor.u-.5);camera.dy+=(camera.h/g.z-camera.h/camera.z)*(g.anchor.v-.5)}const scale=g.scale*(g.kind==='overview'?1:camera.z/g.z),direction=g.kind==='overview'?1:-1;camera.dx+=direction*(mid.x-g.x)/scale;camera.dy+=direction*(mid.y-g.y)/scale;constrainCamera();if(camera.z!==desiredZoom&&!cameraLimited)cameraLimited='zoom';cameraPoint=g.anchor;paintInspection();inspectionMessage()}
function revealInspectedDetail(side){const svg=closeFigures[side].svg;svg.focus({preventScroll:true});svg.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'})}
function bindInspectionSurface(owner,svg,kind){
 const point=e=>setInspectionPoint(svg,e.clientX,e.clientY);
 owner.addEventListener('pointerenter',e=>{if(kind==='overview')previewRegion(null);if(e.pointerType==='mouse'&&inspectionVisible()&&!cameraGesture){cameraPoint=point(e);paintInspection()}});
 owner.addEventListener('pointermove',e=>{if(kind==='overview')e.stopPropagation();if(!inspectionVisible())return;const p=inspectionPointers.get(e.pointerId);if(p){p.x=e.clientX;p.y=e.clientY;p.moved||=Math.hypot(p.x-p.startX,p.y-p.startY)>4;moveInspection()}else if(e.pointerType==='mouse'&&!cameraGesture){cameraPoint=point(e);paintInspection()}});
 owner.addEventListener('pointerleave',()=>{if(!cameraGesture){cameraPoint=null;paintInspection()}});
 owner.addEventListener('pointerdown',e=>{if(!inspectionVisible()||e.button!==0||inspectionPointers.size>=(kind==='overview'?1:2))return;if(inspectionPointers.size&&[...inspectionPointers.values()][0].owner!==owner)return;e.preventDefault();owner.focus({preventScroll:true});inspectionPointers.set(e.pointerId,{owner,svg,kind,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,moved:false});owner.setPointerCapture(e.pointerId);startCameraGesture()});
 const end=e=>{const p=inspectionPointers.get(e.pointerId);if(!p)return;inspectionPointers.delete(e.pointerId);if(owner.hasPointerCapture(e.pointerId))owner.releasePointerCapture(e.pointerId);if(inspectionPointers.size)startCameraGesture();else{cameraGesture=null;cameraPoint=e.pointerType==='mouse'&&e.type==='pointerup'?point(e):null;paintInspection();inspectionMessage();if(kind==='overview'&&!p.moved&&e.type==='pointerup')revealInspectedDetail(Number(svg.dataset.side))}};
 for(const event of ['pointerup','pointercancel','lostpointercapture'])owner.addEventListener(event,end);if(kind==='overview')owner.addEventListener('click',e=>{e.stopPropagation();if(e.detail===0&&inspectionVisible())revealInspectedDetail(Number(svg.dataset.side))});
 owner.addEventListener('focus',()=>{if(inspectionVisible()&&!cameraGesture){cameraPoint={u:.5,v:.5};paintInspection();inspectionMessage()}});owner.addEventListener('blur',()=>{if(!cameraGesture){cameraPoint=null;paintInspection();inspectionMessage()}});
 owner.addEventListener('keydown',e=>{if(!inspectionVisible())return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(kind==='overview'&&['Enter',' '].includes(e.key)){e.preventDefault();revealInspectedDetail(Number(svg.dataset.side));return}if(!d&&!['+','=','-','Home','Escape'].includes(e.key))return;e.preventDefault();if(e.key==='Escape'){stopInspection();return}if(e.key==='Home'){resetInspection();return}if(d){const b=inspectionBoxes()[0];camera.dx+=d[0]*b.w*.08;camera.dy+=d[1]*b.h*.08;constrainCamera()}else cameraZoom(camera.z+(e.key==='-'?-.25:.25));cameraPoint={u:.5,v:.5};paintInspection();inspectionMessage()});
}
for(const f of closeFigures)bindInspectionSurface(f.svg,f.svg,'detail');for(const o of overviews)bindInspectionSurface(o.windowMark,o.svg,'overview');
cameraRange.addEventListener('input',()=>{const value=Number(cameraRange.value)/100;stopInspection();cameraZoom(value)});cameraRange.addEventListener('change',inspectionMessage);cameraReset.addEventListener('click',()=>{resetInspection();cameraRange.focus({preventScroll:true})});
new ResizeObserver(()=>{if(cameraGesture)startCameraGesture();paintInspection()}).observe(closePair);addEventListener('blur',stopInspection);
function initInspection(selected,rects,w,h){const key=version+'|'+selected;if(key!==inspectionKey||!camera){stopInspection();inspectionKey=key;camera=inspectionStates.get(key);if(!camera){camera={w,h,z:1,dx:0,dy:0,origins:rects.map(r=>({x:Math.max(0,Math.min(r.iw-w,r.x+(r.w-w)/2)),y:Math.max(0,Math.min(r.ih-h,r.y+(r.h-h)/2)),iw:r.iw,ih:r.ih}))};inspectionStates.set(key,camera)}}cameraTools.querySelector('label span').textContent=tr('Linked zoom','同步縮放');cameraRange.setAttribute('aria-label',tr('Zoom both original drafts','同步縮放兩份原始稿'));cameraReset.textContent=tr('Reset view','重設檢視');closeCaption.textContent=tr('Drag either detail; both follow. Move or tap a dashed frame above. Pinch or use zoom. Crosshairs match position, not content.','拖曳任一細節，兩份同步移動。移動或點選上方虛線框。雙指或滑桿縮放。十字標記對應位置，不代表相同內容。');cameraKeys.textContent=tr('Arrow keys pan, plus and minus zoom, Home resets, Escape releases capture. Enter on a dashed frame opens its detail.','方向鍵移動、加減鍵縮放、Home 重設、Escape 取消操作。在虛線框按 Enter 開啟細節。');for(let i=0;i<2;i++){overviews[i].svg.setAttribute('aria-label',tr('Inspection location: ','檢視位置：')+closeFigures[i].label.textContent);overviews[i].windowMark.setAttribute('aria-label',tr('Move inspection window or open detail: ','移動檢視框或開啟細節：')+closeFigures[i].label.textContent)}cameraLimited=false;paintInspection();inspectionMessage()}
let closeKey='';
function renderCloseReading(){
 const selected=$('comparison').dataset.note,keys=version.split(''),areas=selected&&coords[selected],available=view==='pair'&&!!areas&&keys.every(k=>areas[k]);
 if(!available){if(closeReading.contains(document.activeElement))$('view-toggle').focus({preventScroll:true});closeReading.open=false;closeReading.hidden=true;stopInspection();closeKey='';return}
 closeReading.hidden=false;closeSummary.querySelector('span').textContent=tr('Compare details: ','比較細節：')+pair({guide:['AI guide','數位人'],map:['Map & exhibits','地圖與展品'],floor:['Floor selection','樓層選擇']}[selected]);
 
 // These dimensions are the original JPEGs; the browser regression checks them.
 const sizes={'1':[1280,720],a:[1280,717],b:[1280,720]};
 const rects=keys.map(k=>{const [x,y,w,h]=areas[k],[iw,ih]=sizes[k];return {x:x*iw,y:y*ih,w:w*iw,h:h*ih,iw,ih}});
 const cropW=Math.min(...rects.map(r=>r.iw),Math.ceil(Math.max(...rects.map(r=>r.w))*1.13)),cropH=Math.min(...rects.map(r=>r.ih),Math.ceil(Math.max(...rects.map(r=>r.h))*1.13));
 const key=version+'|'+selected+'|'+lang+'|'+cropW+'|'+cropH;if(key===closeKey){paintInspection();return}closeKey=key;closePair.dataset.wide=String(cropW/cropH>1.2);closePair.style.setProperty('--crop-ratio',cropW+' / '+cropH);
 for(let i=0;i<2;i++){const r=rects[i],f=closeFigures[i],x=Math.max(0,Math.min(r.iw-cropW,r.x+(r.w-cropW)/2)),y=Math.max(0,Math.min(r.ih-cropH,r.y+(r.h-cropH)/2));f.svg.setAttribute('viewBox',[x,y,cropW,cropH].join(' '));f.svg.setAttribute('aria-label',frames[keys[i]].name+' · '+pair(traceTitles[selected]));f.label.textContent=frames[keys[i]].label;f.image.setAttribute('href',frames[keys[i]].src);f.image.setAttribute('width',r.iw);f.image.setAttribute('height',r.ih);for(const [k,v] of Object.entries({x:r.x,y:r.y,width:r.w,height:r.h}))f.mark.setAttribute(k,v)}initInspection(selected,rects,cropW,cropH);
}
const priorProof=renderProof;renderProof=function(...args){priorProof(...args);renderCloseReading()};
for(const im of [$('compare-old'),$('compare-new')])im.addEventListener('load',renderCloseReading);
closeReading.addEventListener('toggle',()=>{closeSummary.querySelector('b').textContent=closeReading.open?'−':'+';if(closeReading.open)renderCloseReading();else stopInspection();paintInspection()});renderCloseReading();

const previous=window.updateWorkPreview;window.updateWorkPreview=()=>{previous();render();if(activeRoute!=='study')stopInspection();else paintInspection()};render();
})();
