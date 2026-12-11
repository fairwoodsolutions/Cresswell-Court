/* Cookie consent + Google Analytics 4. Nothing from Google loads until the visitor accepts. */
(function(){
  var ID="G-KVMLT50H6H",KEY="cc_analytics_consent";
  function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
  var loaded=false;
  function load(){
    if(loaded)return;loaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    gtag("js",new Date());
    gtag("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(s);
  }
  window.ccTrack=function(name,params){if(loaded&&window.gtag)gtag("event",name,params||{})};
  function css(){
    var st=document.createElement("style");
    st.textContent="#ccb{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;background:#0f1b2d;color:#f4efe4;border:1px solid #b89b5e;padding:18px 20px;z-index:9999;font:14px/1.5 Jost,system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)}#ccb p{margin:0 0 12px}#ccb a{color:#d9c38f}#ccb .b{display:flex;gap:10px;flex-wrap:wrap}#ccb button{font:inherit;cursor:pointer;padding:9px 18px;border:1px solid #b89b5e;background:transparent;color:#f4efe4;letter-spacing:.03em}#ccb button.y{background:#b89b5e;color:#0f1b2d;font-weight:500}#ccb button:hover{background:#d9c38f;color:#0f1b2d}";
    document.head.appendChild(st);
  }
  function banner(){
    var old=document.getElementById("ccb");if(old)old.remove();
    var d=document.createElement("div");d.id="ccb";d.setAttribute("role","dialog");d.setAttribute("aria-label","Cookie choices");
    d.innerHTML='<p>We would like to use Google Analytics cookies to count visits and see which pages are useful. No advertising, and nothing is shared for marketing. <a href="/privacy#cookies">Privacy and cookies</a></p><div class="b"><button class="y" type="button" id="ccy">Accept analytics</button><button type="button" id="ccn">No thanks</button></div>';
    document.body.appendChild(d);
    document.getElementById("ccy").onclick=function(){set("granted");d.remove();load()};
    document.getElementById("ccn").onclick=function(){set("denied");d.remove()};
  }
  window.ccSettings=function(){banner()};
  function init(){
    css();
    var v=get();
    if(v==="granted")load();else if(v!=="denied")banner();
    document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-cookie-settings]");if(a){e.preventDefault();banner()}});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
