(function(){
  "use strict";
  window.addEventListener("load",function(){
    var hud=document.getElementById("hc-pvp-hud");
    var keys={KeyW:"w",KeyA:"a",KeyS:"s",KeyD:"d"};
    var pressed=new Set(), clicks=[];
    function get(key,def){try{return localStorage.getItem("hcunion.pvp."+key)??def}catch(e){return def}}
    function put(key,value){try{localStorage.setItem("hcunion.pvp."+key,String(value))}catch(e){}}
    var shown=get("visible","true")==="true";
    var cpsEnabled=get("cps","true")==="true";
    var keysEnabled=get("keys","true")==="true";
    var toggleKey=get("toggleKey","F8");
    function typing(){var e=document.activeElement;return !!e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable)}
    function paint(){
      hud.hidden=!shown;
      document.getElementById("hc-keys").hidden=!keysEnabled;
      document.getElementById("hc-cps").hidden=!cpsEnabled;
      Object.keys(keys).forEach(function(code){document.getElementById("hc-key-"+keys[code]).classList.toggle("on",pressed.has(code))});
      var now=Date.now();clicks=clicks.filter(function(t){return now-t<1000});
      document.getElementById("hc-cps").firstChild.nodeValue=String(clicks.length);
    }
    document.addEventListener("keydown",function(e){
      if(e.code===toggleKey&&!e.repeat&&!typing()){shown=!shown;put("visible",shown);paint();e.preventDefault();return;}
      if(keys[e.code]){pressed.add(e.code);paint();}
    },true);
    document.addEventListener("keyup",function(e){if(keys[e.code]){pressed.delete(e.code);paint();}},true);
    window.addEventListener("blur",function(){pressed.clear();paint()});
    document.addEventListener("pointerdown",function(e){
      var frame=document.getElementById("game_frame");
      if(frame&&frame.contains(e.target)&&e.button!==undefined){clicks.push(Date.now());paint();}
    },true);

    var body=document.querySelector("#hc-config .hc-body");
    if(body){
      var section=document.createElement("div");section.className="hc-section";section.textContent="PVP HUD · VISUAL INPUT ONLY";body.appendChild(section);
      function row(id,label,checked){
        var l=document.createElement("label");l.className="hc-row";
        var span=document.createElement("span");span.innerHTML="<strong>"+label+"</strong>";
        var input=document.createElement("input");input.type="checkbox";input.checked=checked;input.id=id;
        l.appendChild(span);l.appendChild(input);body.appendChild(l);return input;
      }
      var keyOpt=row("hc-pvp-keys-toggle","Keystrokes",keysEnabled);
      var cpsOpt=row("hc-pvp-cps-toggle","Mouse CPS",cpsEnabled);
      var visibility=row("hc-pvp-visible-toggle","Show HUD",shown);
      var bindRow=document.createElement("div");bindRow.className="hc-row";
      var bindText=document.createElement("span");bindText.innerHTML="<strong>HUD toggle key</strong><small>Press to show/hide the overlay</small>";
      var bind=document.createElement("button");bind.className="hc-button";bind.type="button";bind.textContent=toggleKey;
      bindRow.appendChild(bindText);bindRow.appendChild(bind);body.appendChild(bindRow);
      var waiting=false;
      keyOpt.addEventListener("change",function(){keysEnabled=keyOpt.checked;put("keys",keysEnabled);paint()});
      cpsOpt.addEventListener("change",function(){cpsEnabled=cpsOpt.checked;put("cps",cpsEnabled);paint()});
      visibility.addEventListener("change",function(){shown=visibility.checked;put("visible",shown);paint()});
      bind.addEventListener("click",function(){waiting=true;bind.textContent="Press a key…"});
      document.addEventListener("keydown",function(e){if(waiting){e.preventDefault();e.stopPropagation();toggleKey=e.code;put("toggleKey",toggleKey);bind.textContent=toggleKey;waiting=false;}},true);
      var reset=document.getElementById("hc-reset");
      if(reset)reset.addEventListener("click",function(){
        keysEnabled=true;cpsEnabled=true;shown=true;toggleKey="F8";
        keyOpt.checked=cpsOpt.checked=visibility.checked=true;bind.textContent=toggleKey;
        ["keys","cps","visible","toggleKey"].forEach(function(k){try{localStorage.removeItem("hcunion.pvp."+k)}catch(e){}});paint();
      });
    }
    paint();setInterval(paint,100);
  });
})();
