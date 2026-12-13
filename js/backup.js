/* BricolApp – backup in una cartella scelta dall'utente (File System Access API). Nessun dato esce dal dispositivo. */
(function(){
"use strict";
var OPT="bricolapp_bk",MAX=10,RE=/^bricolapp-backup-.*\.json$/;
var supportato=typeof window.showDirectoryPicker==="function";
function db(){return new Promise(function(res,rej){var r=indexedDB.open("bricolapp-bk",1);r.onupgradeneeded=function(){r.result.createObjectStore("h")};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function idb(modo,fn){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction("h",modo),s=t.objectStore("h"),q=fn(s);t.oncomplete=function(){res(q&&q.result)};t.onerror=function(){rej(t.error)}})})}
function cartella(){return supportato?idb("readonly",function(s){return s.get("cartella")}).catch(function(){return null}):Promise.resolve(null)}
function opzioni(){try{return JSON.parse(localStorage.getItem(OPT))||{}}catch(e){return{}}}
function setOpz(o){var x=opzioni();Object.keys(o).forEach(function(k){x[k]=o[k]});try{localStorage.setItem(OPT,JSON.stringify(x))}catch(e){}}
function permesso(h,chiedi){var o={mode:"readwrite"};
  return Promise.resolve(h.queryPermission?h.queryPermission(o):"granted").then(function(p){if(p==="granted")return true;if(!chiedi||!h.requestPermission)return false;return h.requestPermission(o).then(function(r){return r==="granted"})})}
function scegli(){return window.showDirectoryPicker({mode:"readwrite",id:"bricolapp"}).then(function(h){return idb("readwrite",function(s){return s.put(h,"cartella")}).then(function(){return h})})}
function dimentica(){return idb("readwrite",function(s){return s.delete("cartella")})}
function stampa(){var d=new Date(),p=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"_"+p(d.getHours())+p(d.getMinutes())}
function oggi(){return new Date().toISOString().slice(0,10)}
function elenco(h){return(async function(){var a=[];for await(var e of h.values()){if(e.kind==="file"&&RE.test(e.name))a.push(e.name)}return a.sort().reverse()})()}
function scrivi(testo,chiedi){
  return cartella().then(function(h){
    if(!h)throw new Error("nessuna-cartella");
    return permesso(h,chiedi).then(function(ok){
      if(!ok)throw new Error("permesso");
      var nome="bricolapp-backup-"+stampa()+".json";
      return h.getFileHandle(nome,{create:true}).then(function(fh){return fh.createWritable()}).then(function(w){return w.write(testo).then(function(){return w.close()})})
        .then(function(){return elenco(h)}).then(function(l){return Promise.all(l.slice(MAX).map(function(n){return h.removeEntry(n).catch(function(){})}))})
        .then(function(){setOpz({ultimo:oggi(),ultimoNome:nome});return{cartella:h.name,nome:nome}});
    });
  });
}
function leggi(nome,chiedi){return cartella().then(function(h){if(!h)throw new Error("nessuna-cartella");return permesso(h,chiedi).then(function(ok){if(!ok)throw new Error("permesso");return h.getFileHandle(nome)}).then(function(fh){return fh.getFile()}).then(function(f){return f.text()})})}
function lista(chiedi){return cartella().then(function(h){if(!h)return[];return permesso(h,chiedi).then(function(ok){if(!ok)throw new Error("permesso");return elenco(h)})})}
/* all'apertura: backup automatico una volta al giorno, solo se il permesso è ancora valido */
function auto(testo){var o=opzioni();if(!supportato||!o.auto||o.ultimo===oggi())return Promise.resolve(null);
  return scrivi(testo(),false).then(function(r){return{ok:true,r:r}}).catch(function(e){return{ok:false,e:e.message}})}
window.BricolBackup={supportato:supportato,cartella:cartella,scegli:scegli,dimentica:dimentica,scrivi:scrivi,leggi:leggi,lista:lista,auto:auto,opzioni:opzioni,setOpz:setOpz};
})();
