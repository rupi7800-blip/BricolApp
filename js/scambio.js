/* BricolApp – scambio dati: Excel (xlsx), Markdown, JSON di condivisione. Nessuna libreria esterna. */
(function(){
"use strict";
var enc=new TextEncoder();

/* ---------- ZIP minimo (senza compressione) ---------- */
var CRC=(function(){var t=[],c,n,k;for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zip(files){ /* files: [{name,data:string}] → Uint8Array */
  var parts=[],cen=[],off=0,d=new Date();
  var time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),date=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  files.forEach(function(f){
    var nm=enc.encode(f.name),data=enc.encode(f.data),crc=crc32(data);
    var h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,time,true);h.setUint16(12,date,true);
    h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),nm,data);
    var c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,time,true);c.setUint16(14,date,true);
    c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cen.push(new Uint8Array(c.buffer),nm);
    off+=30+nm.length+data.length;
  });
  var cs=0;cen.forEach(function(p){cs+=p.length});
  var e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  var all=parts.concat(cen,[new Uint8Array(e.buffer)]),n=0;all.forEach(function(p){n+=p.length});
  var out=new Uint8Array(n),o=0;all.forEach(function(p){out.set(p,o);o+=p.length});return out;
}

/* ---------- XLSX ---------- */
function xe(s){return String(s==null?"":s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function col(i){var s="";i++;while(i>0){var m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function sheetXml(rows,widths){
  var x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'+
   '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>';
  widths.forEach(function(w,i){x+='<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'});
  x+='</cols><sheetData>';
  rows.forEach(function(r,ri){
    x+='<row r="'+(ri+1)+'">';
    r.forEach(function(v,ci){x+='<c r="'+col(ci)+(ri+1)+'" t="inlineStr" s="'+(ri===0?1:2)+'"><is><t xml:space="preserve">'+xe(v)+'</t></is></c>'});
    x+='</row>';
  });
  return x+'</sheetData><pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/></worksheet>';
}
function xlsx(sheets){ /* sheets: [{nome,righe,larghezze}] → Blob */
  var ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>';
  sheets.forEach(function(s,i){ct+='<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'});
  ct+='</Types>';
  var wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>';
  sheets.forEach(function(s,i){wb+='<sheet name="'+xe(s.nome.slice(0,31))+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'});
  wb+='</sheets></workbook>';
  var rel='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">';
  sheets.forEach(function(s,i){rel+='<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'});
  rel+='<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
  var st='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts>'+
   '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF3B5B3A"/><bgColor indexed="64"/></patternFill></fill></fills>'+
   '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFBBBBBB"/></left><right style="thin"><color rgb="FFBBBBBB"/></right><top style="thin"><color rgb="FFBBBBBB"/></top><bottom style="thin"><color rgb="FFBBBBBB"/></bottom><diagonal/></border></borders>'+
   '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+
   '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>'+
   '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  var f=[{name:"[Content_Types].xml",data:ct},{name:"_rels/.rels",data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
    {name:"xl/workbook.xml",data:wb},{name:"xl/_rels/workbook.xml.rels",data:rel},{name:"xl/styles.xml",data:st}];
  sheets.forEach(function(s,i){f.push({name:"xl/worksheets/sheet"+(i+1)+".xml",data:sheetXml(s.righe,s.larghezze)})});
  return new Blob([zip(f)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}

/* ---------- pulizia dei dati importati ---------- */
function str(v,max){return typeof v==="string"?v.slice(0,max||4000):(typeof v==="number"?String(v):"")}
function arr(v,max){return Array.isArray(v)?v.map(function(x){return str(x,max||1500).trim()}).filter(Boolean).slice(0,200):[]}
function okId(id,p){return typeof id==="string"&&/^[a-z]{1,3}-u[a-z0-9]{3,20}$/.test(id)?id:null}
function cleanSettore(x,uid){if(!x||typeof x!=="object")return null;var n=str(x.nome,80).trim();if(!n)return null;return{id:okId(x.id)||uid("s"),nome:n,icona:str(x.icona,8).trim()||"🔧"}}
function cleanLavoro(x,uid){if(!x||typeof x!=="object")return null;var t=str(x.titolo,200).trim();if(!t)return null;
  var d=+x.diff;if(!(d>=1&&d<=3))d=1;
  return{id:okId(x.id)||uid("l"),settore:str(x.settore,60).trim()||"varie",titolo:t,diff:d,tempo:str(x.tempo,120).trim(),attrezzi:arr(x.attrezzi,200),materiali:arr(x.materiali,200),passi:arr(x.passi),note:str(x.note,3000).trim(),prep:arr(x.prep,60)}}
function cleanPrep(x,uid){if(!x||typeof x!=="object")return null;var n=str(x.nome,200).trim();if(!n)return null;
  return{id:okId(x.id)||uid("p"),nome:n,cat:str(x.cat,80).trim()||"Altro",quanto:str(x.quanto,200).trim(),ingredienti:arr(x.ingredienti),passi:arr(x.passi),nota:str(x.nota,3000).trim()}}
function cleanGuida(x,uid){if(!x||typeof x!=="object")return null;var t=str(x.titolo,200).trim(),tx=str(x.testo,30000).trim();if(!t||!tx)return null;
  return{id:okId(x.id)||uid("g"),settore:str(x.settore,60).trim()||"varie",titolo:t,testo:tx}}

/* ---------- Markdown: esporta ---------- */
var DIFFN={1:"Facile",2:"Media",3:"Impegnativa"};
function mdExport(c,settoriNomi){ /* c: {settori,lavori,prep,guide,extraAtt,extraMat,possesso} */
  var o=["<!-- BricolApp v1 -->","# BricolApp – contenuti condivisi","","_Esportato il "+new Date().toISOString().slice(0,10)+". Si può importare in BricolApp con «Importa» (file .md o .json)._",""];
  (c.settori||[]).forEach(function(s){o.push("## Settore: "+s.nome,"<!-- id: "+s.id+" -->","- Icona: "+(s.icona||""),"")});
  (c.lavori||[]).forEach(function(l){
    o.push("## Lavoro: "+l.titolo,"<!-- id: "+l.id+" -->","- Settore: "+(settoriNomi[l.settore]||l.settore)+" {"+l.settore+"}","- Difficoltà: "+DIFFN[l.diff]+" ("+l.diff+")","- Tempo: "+l.tempo);
    if((l.prep||[]).length)o.push("- Preparazioni: "+l.prep.join(", "));
    o.push("","### Attrezzatura");(l.attrezzi||[]).forEach(function(a){o.push("- "+a)});
    o.push("","### Materiale");(l.materiali||[]).forEach(function(a){o.push("- "+a)});
    o.push("","### Passi");(l.passi||[]).forEach(function(p,i){o.push((i+1)+". "+p)});
    if(l.note)o.push("","### Note",l.note);
    o.push("");
  });
  (c.prep||[]).forEach(function(p){
    o.push("## Preparazione: "+p.nome,"<!-- id: "+p.id+" -->","- Categoria: "+(p.cat||""),"- Quantità: "+(p.quanto||""),"","### Ingredienti");
    (p.ingredienti||[]).forEach(function(a){o.push("- "+a)});o.push("","### Passi");(p.passi||[]).forEach(function(a,i){o.push((i+1)+". "+a)});
    if(p.nota)o.push("","### Note",p.nota);o.push("");
  });
  (c.guide||[]).forEach(function(g){
    o.push("## Guida: "+g.titolo,"<!-- id: "+g.id+" -->","- Settore: "+(settoriNomi[g.settore]||g.settore)+" {"+g.settore+"}","","### Testo",g.testo,"");
  });
  if((c.extraAtt||[]).length){o.push("## Attrezzatura aggiunta","");c.extraAtt.forEach(function(a){o.push("- "+a)});o.push("")}
  if((c.extraMat||[]).length){o.push("## Materiale aggiunto","");c.extraMat.forEach(function(a){o.push("- "+a)});o.push("")}
  if(c.possesso){
    if((c.possesso.att||[]).length){o.push("## Possiedo: attrezzatura","");c.possesso.att.forEach(function(a){o.push("- "+a)});o.push("")}
    if((c.possesso.mat||[]).length){o.push("## Possiedo: materiale","");c.possesso.mat.forEach(function(a){o.push("- "+a)});o.push("")}
  }
  return o.join("\n");
}

/* ---------- Markdown: leggi ---------- */
function mdParse(text,uid,settoriLista){
  var out={settori:[],lavori:[],prep:[],guide:[],extraAtt:[],extraMat:[],possesso:{att:[],mat:[]}};
  var lines=String(text).replace(/\r/g,"").split("\n"),blocks=[],cur=null,sub=null;
  lines.forEach(function(ln){
    var m=/^##\s+(.+?)\s*$/.exec(ln);
    if(m&&!/^###/.test(ln)){var h=m[1],k=h.indexOf(":");cur={tipo:(k>=0?h.slice(0,k):h).trim().toLowerCase(),titolo:k>=0?h.slice(k+1).trim():"",id:null,meta:{},subs:{},order:[]};sub=null;blocks.push(cur);return}
    if(!cur)return;
    var s=/^###\s+(.+?)\s*$/.exec(ln);
    if(s){sub=s[1].trim().toLowerCase();cur.subs[sub]=[];cur.order.push(sub);return}
    var idm=/^<!--\s*id:\s*(\S+?)\s*-->$/.exec(ln.trim());
    if(idm){cur.id=idm[1];return}
    if(/^<!--/.test(ln.trim()))return;
    if(sub===null){var mm=/^-\s+([^:]+):\s*(.*)$/.exec(ln);if(mm)cur.meta[mm[1].trim().toLowerCase()]=mm[2].trim();return}
    cur.subs[sub].push(ln);
  });
  function bullets(a){return(a||[]).map(function(x){return x.replace(/^\s*(?:[-*]|\d+[.)])\s+/,"").trim()}).filter(function(x,i){return x});}
  function items(a){return bullets((a||[]).filter(function(x){return /^\s*(?:[-*]|\d+[.)])\s+/.test(x)}))}
  function free(a){return(a||[]).join("\n").trim()}
  function settoreRef(v){ /* "Nome {id}" → id */
    if(!v)return"varie";var m=/\{([^}]+)\}\s*$/.exec(v);if(m)return m[1];
    var n=v.trim().toLowerCase(),f=(settoriLista||[]).filter(function(s){return s.nome.toLowerCase()===n})[0];return f?f.id:"varie"}
  blocks.forEach(function(b){
    var t=b.tipo;
    if(t==="settore"){var s=cleanSettore({id:b.id,nome:b.titolo,icona:b.meta["icona"]},uid);if(s)out.settori.push(s)}
    else if(t==="lavoro"){var d=/(\d)/.exec(b.meta["difficoltà"]||b.meta["difficolta"]||"");var dn=d?+d[1]:({facile:1,media:2,impegnativa:3})[(b.meta["difficoltà"]||"").toLowerCase().split(" ")[0]]||1;
      var l=cleanLavoro({id:b.id,settore:settoreRef(b.meta["settore"]),titolo:b.titolo,diff:dn,tempo:b.meta["tempo"],attrezzi:items(b.subs["attrezzatura"]),materiali:items(b.subs["materiale"]||b.subs["materiali"]),passi:items(b.subs["passi"]),note:free(b.subs["note"]),prep:(b.meta["preparazioni"]||"").split(",").map(function(x){return x.trim()}).filter(Boolean)},uid);if(l)out.lavori.push(l)}
    else if(t==="preparazione"){var p=cleanPrep({id:b.id,nome:b.titolo,cat:b.meta["categoria"],quanto:b.meta["quantità"]||b.meta["quantita"],ingredienti:items(b.subs["ingredienti"]),passi:items(b.subs["passi"]),nota:free(b.subs["note"])},uid);if(p)out.prep.push(p)}
    else if(t==="guida"){var g=cleanGuida({id:b.id,settore:settoreRef(b.meta["settore"]),titolo:b.titolo,testo:free(b.subs["testo"])},uid);if(g)out.guide.push(g)}
  });
  /* sezioni semplici (liste dirette sotto ##): rilette senza sottotitoli */
  var cur2=null;
  lines.forEach(function(ln){
    var m=/^##\s+(.+?)\s*$/.exec(ln);
    if(m&&!/^###/.test(ln)){var h=m[1].trim().toLowerCase();cur2=h==="attrezzatura aggiunta"?out.extraAtt:h==="materiale aggiunto"?out.extraMat:h==="possiedo: attrezzatura"?out.possesso.att:h==="possiedo: materiale"?out.possesso.mat:null;return}
    if(cur2){var b=/^\s*-\s+(.+)$/.exec(ln);if(b)cur2.push(b[1].trim().slice(0,200))}
  });
  out.extraAtt=out.extraAtt.filter(function(x,i,a){return x&&a.indexOf(x)===i});
  return out;
}

window.BricolIO={xlsx:xlsx,mdExport:mdExport,mdParse:mdParse,clean:{settore:cleanSettore,lavoro:cleanLavoro,prep:cleanPrep,guida:cleanGuida},arr:arr};
})();
