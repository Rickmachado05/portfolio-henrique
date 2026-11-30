// Gera os dois PDFs da ficha universal do Ímpeto RPG, sem dependências externas.
function makeSheet(editable){
 const W=595.28,H=841.89,M=36,CW=W-2*M, objects=[null], pages=[], fields=[], names=new Set();
 const n=v=>Number(v.toFixed(2)).toString();
 const ps=s=>"("+Array.from(String(s),c=>{const v=c.charCodeAt(0);if(v===40||v===41||v===92)return "\\"+c;if(v<32||v>126){if(v>255)throw Error("Non-WinAnsi character: "+c);return "\\"+v.toString(8).padStart(3,"0")}return c}).join("")+")";
 const reserve=()=>objects.push(null)-1;
 const put=(i,s)=>{if(objects[i]!==null)throw Error("Duplicate PDF object");objects[i]=s;return i};
 const add=s=>put(reserve(),s);
 const stream=(dict,s)=>`<< ${dict} /Length ${s.length} >>\nstream\n${s}\nendstream`;
 const catalog=reserve(),root=reserve(),regular=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"),bold=add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"),serif=add("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>");
 const ink=editable?"0.17 0.10 0.23":"0.10 0.10 0.10",accent=editable?"0.32 0.16 0.45":"0.13 0.13 0.13",lineColor=editable?"0.59 0.51 0.65":"0.45 0.45 0.45",muted=editable?"0.33 0.27 0.38":"0.28 0.28 0.28",tint=editable?"0.96 0.94 0.98":"0.97 0.97 0.97";
 let ops=[],ann=[],pid,sectionId;
 const txt=(x,y,s,size=10,font="F1",color=ink)=>ops.push(`BT /${font} ${n(size)} Tf ${color} rg 1 0 0 1 ${n(x)} ${n(H-y)} Tm ${ps(s)} Tj ET`);
 const line=(x,y,x2,y2,color=lineColor,width=.6)=>ops.push(`${color} RG ${n(width)} w ${n(x)} ${n(H-y)} m ${n(x2)} ${n(H-y2)} l S`);
 const rect=(x,y,w,h,fill=null,stroke=lineColor,width=.6)=>{if(x<M-2||x+w>W-M+2||y<0||y+h>H-34)throw Error("Box out of bounds "+[x,y,w,h]);ops.push(`${stroke} RG ${n(width)} w ${fill?fill+" rg ":""}${n(x)} ${n(H-y-h)} ${n(w)} ${n(h)} re ${fill?"B":"S"}`)};
 function field(id,label,x,y,w,h=32,multi=false){
  if(names.has(id))throw Error("Duplicate field "+id);names.add(id);
  txt(x,y+10,label,8.8,"F2",muted);const top=y+15,ht=h-15;
  rect(x,top,w,ht,null,lineColor,.55);
  if(!editable&&multi)for(let yy=top+15;yy<top+ht-5;yy+=15)line(x+5,yy,x+w-5,yy,"0.78 0.78 0.78",.3);
  if(editable){
    const appearance=add(stream(`/Type /XObject /Subtype /Form /FormType 1 /BBox [0 0 ${n(w)} ${n(ht)}] /Resources << >>`,"q Q\n"));
    const widget=add(`<< /Type /Annot /Subtype /Widget /FT /Tx /T ${ps(id)} /TU ${ps(label)} /Rect [${n(x)} ${n(H-top-ht)} ${n(x+w)} ${n(H-top)}] /P ${pid} 0 R /F 4 /Ff ${multi?4096:0} /V () /DV () /DA (/Helv 10 Tf 0 g) /AP << /N ${appearance} 0 R >> /BS << /W 0 >> >>`);
    ann.push(widget);fields.push(widget);
  }
 }
 function row(y,items,h=35){let x=M;for(const [id,label,w] of items){field(id,label,x,y,w,h);x+=w+8}if(x-8>W-M+.1)throw Error("Row overflow")}
 const full=(id,label,y,h)=>field(id,label,M,y,CW,h,true);
 function section(y,title){ops.push(`${tint} rg ${n(M)} ${n(H-y-22)} ${n(CW)} 22 re f`);line(M,y+22,W-M,y+22,accent,.65);txt(M+7,y+15,title,10.5,"F2",accent)}
 function start(num,title,subtitle){pid=reserve();pages.push(pid);ops=[];ann=[];sectionId=num;txt(M,36,"ÍMPETO RPG 1.0",11,"F2",accent);txt(W-173,36,"EDIÇÃO DE PLAYTEST",9,"F2",muted);line(M,45,W-M,45,accent,1.4);txt(M,76,title,25,"F3",accent);txt(M,96,subtitle,10,"F1",muted);line(M,105,W-M,105,lineColor,.55);line(M,H-32,W-M,H-32,lineColor,.55);txt(M,H-19,"Ficha universal de personagem  |  Henrique Machado Souza",8,"F1",muted);txt(W-66,H-19,`${num} / 6`,8,"F2",accent)}
 function finish(){const contents=add(stream("",ops.join("\n")+"\n"));put(pid,`<< /Type /Page /Parent ${root} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${regular} 0 R /F2 ${bold} 0 R /F3 ${serif} 0 R >> >> /Contents ${contents} 0 R${ann.length?" /Annots ["+ann.map(a=>a+" 0 R").join(" ")+"]":""} >>`)}
 const half=(CW-8)/2, third=(CW-16)/3, fourth=(CW-24)/4, fifth=(CW-32)/5;
 start(1,"Identidade e recursos","Registre os valores definidos pela sua campanha. Nenhum valor é obrigatório.");
 section(119,"01  IDENTIDADE");
 row(148,[["nome","Nome do personagem",half],["jogador","Jogador",half]]);
 row(190,[["campanha","Campanha / universo",half],["arquetipo","Arquétipo (opcional)",half]]);
 row(232,[["conceito","Conceito / função",half],["genero","Gênero / pronomes (opcional)",half]]);
 section(280,"02  RECURSOS");
 row(310,[["hp_max","HP máximo",fourth],["hp_atual","HP atual",fourth],["en_ref","Energia de referência",fourth],["en_atual","Energia atual",fourth]]);
 row(352,[["ca_base","CA Base",fourth],["ca_efetiva","CA Efetiva",fourth],["ataque","Ataque Base",fourth],["regen","Regeneração",fourth]]);
 row(394,[["iniciativa","Iniciativa",half],["condicao","Condições / efeitos atuais",half]]);
 txt(M,443,"Energia não tem teto de acúmulo; a cura não excede o HP máximo.",9,"F1",muted);
 section(459,"03  ATRIBUTOS  (1 A 20)");
 row(489,[["forca","Força",fourth],["agilidade","Agilidade",fourth],["destreza","Destreza",fourth],["vigor","Vigor",fourth]]);
 row(531,[["intelecto","Intelecto",fourth],["percepcao","Percepção",fourth],["vontade","Vontade",fourth],["presenca","Presença",fourth]]);
 section(579,"04  ORÇAMENTOS DA CAMPANHA");
 row(609,[["pa","PA total / usado",fifth],["pr","PR total / usado",fifth],["pt","PT total / usado",fifth],["pc","PC total / usado",fifth],["px","PX total / usado",fifth]]);
 row(651,[["teto_atrib","Base / teto na criação",third],["teto_pc","Teto PC ativa / passiva",third],["teto_px","Teto PX por técnica",third]]);
 row(693,[["espacos","Espaços ativos / passivos / exploração",half],["modulos","Módulos opcionais / escala",half]]);
 full("recursos_compra","Distribuição de PR e observações da escala",735,59);finish();
 start(2,"Perícias e história","Registre o treinamento, as capacidades narrativas e a identidade do personagem.");
 section(119,"05  PERÍCIAS");
 txt(M,153,"Bônus de referência experimental: não treinado +0, treinado +2, especialista +4.",9,"F1",muted);
 const skills=["Atletismo","Acrobacia","Furtividade","Precisão Manual","Atenção","Investigação","Sobrevivência","Condução","Conhecimento","Engenharia","Medicina","Persuasão","Enganação","Intimidação","Empatia","Liderança"];
 for(let i=0;i<8;i++){const y=164+i*25;for(let j=0;j<2;j++){const k=i+j*8,x=M+j*(half+8);txt(x,y+14,skills[k],9.5,"F2");field("pericia_"+k,"",x+half-65,y-6,65,25)}}
 txt(M,379,"Anote o bônus e, quando necessário, a especialização narrativa.",9,"F1",muted);
 section(397,"06  VANTAGENS E TALENTOS (SE UTILIZADOS)");
 full("vantagem","Vantagem e descrição / limites",427,57);
 full("talento","Talento de arquétipo e descrição / limites",492,57);
 section(564,"07  HISTÓRIA E PERSONALIDADE");
 full("aparencia","Aparência / personalidade",594,58);
 full("historia","História, objetivos e motivação",661,76);
 full("vinculos","Vínculos, contatos e informações importantes",745,49);finish();
 function ability(prefix,y,i,kind){
   section(y,`${kind}  ${i}`);
   const x=M;
   row(y+27,[[prefix+"nome","Nome",half],[prefix+"tipo","Tipo / categoria / ativação",half]],32);
   row(y+64,[[prefix+"pc","PC",fifth],[prefix+"px","PX",fifth],[prefix+"en","Energia por uso",fifth],[prefix+"alvos","Alvos / alcance",fifth],[prefix+"duracao","Duração",fifth]],32);
   full(prefix+"efeitos","Efeitos principal e secundários / manifestação narrativa",y+101,53);
   full(prefix+"limites","Gatilho, teste, resistência, contrajogo e limites de uso",y+159,52);
 }
 start(3,"Habilidades de combate","Modelo de três registros. Use apenas os espaços definidos pelo mestre.");
 for(let i=0;i<3;i++)ability("combate"+(i+1)+"_",119+i*224,i+1,"HABILIDADE");finish();
 start(4,"Combate e passivas","Registre técnicas ativas, reações ou passivas conforme a configuração da mesa.");
 for(let i=0;i<3;i++)ability("combate"+(i+4)+"_",119+i*224,i+4,"HABILIDADE");finish();
 start(5,"Técnicas de exploração","Orçamento PX independente de PC. Técnicas híbridas registram os dois custos.");
 for(let i=0;i<3;i++)ability("exploracao"+(i+1)+"_",119+i*224,i+1,"TÉCNICA");finish();
 start(6,"Inventário e evolução","Registre equipamentos, cargas, efeitos de itens e Marcos de Desenvolvimento.");
 section(119,"08  INVENTÁRIO");
 const itemWidths=[127,65,49,CW-127-65-49-24];
 for(let i=0;i<5;i++)row(147+i*35,[[`item${i}_nome`,"Item",itemWidths[0]],[`item${i}_cat`,"Categoria",itemWidths[1]],[`item${i}_qtd`,"Qtd.",itemWidths[2]],[`item${i}_local`,"Portador / localização / descrição",itemWidths[3]]],31);
 section(333,"09  ITENS ESPECIALIZADOS (SE UTILIZADOS)");
 row(361,[["esp_item","Nome do item",half],["esp_categoria","Categoria / quantidade / cargas",half]]);
 row(403,[["esp_pc","PE-C",fourth],["esp_px","PE-X",fourth],["esp_en","Energia / cargas por uso",fourth],["esp_duracao","Duração / alcance",fourth]]);
 full("esp_efeitos","Efeito, ativação, gatilho, recarga, limitações e contrajogo",445,73);
 txt(M,534,"PE mede a potência do item; não é moeda nem orçamento do personagem.",9,"F1",muted);
 section(550,"10  MARCOS DE DESENVOLVIMENTO");
 for(let i=0;i<3;i++)row(578+i*42,[[`marco${i}_nome`,"Marco / data",third],[`marco${i}_pontos`,"Orçamento liberado",third],[`marco${i}_melhoria`,"Melhoria registrada",third]]);
 full("notas","Anotações, acordos e próximas revisões",709,85);finish();
 const form=editable?add(`<< /Fields [${fields.map(x=>x+" 0 R").join(" ")}] /NeedAppearances true /DA (/Helv 10 Tf 0 g) /DR << /Font << /Helv ${regular} 0 R >> >> >>`):null;
 put(root,`<< /Type /Pages /Kids [${pages.map(x=>x+" 0 R").join(" ")}] /Count ${pages.length} >>`);
 put(catalog,`<< /Type /Catalog /Pages ${root} 0 R /Lang (pt-BR)${form?" /AcroForm "+form+" 0 R":""} >>`);
 const info=add(`<< /Title ${ps("Ímpeto RPG 1.0 - Ficha universal de personagem")} /Author ${ps("Henrique Machado Souza")} /Subject ${ps(editable?"Ficha preenchível digital":"Versão econômica para impressão")} >>`);
 let out="%PDF-1.4\n",offsets=[0];for(let i=1;i<objects.length;i++){if(objects[i]===null)throw Error("Missing object "+i);offsets[i]=out.length;out+=`${i} 0 obj\n${objects[i]}\nendobj\n`}
 const xref=out.length;out+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`;for(let i=1;i<objects.length;i++)out+=`${String(offsets[i]).padStart(10,"0")} 00000 n \n`;out+=`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
 if(!/^[\x00-\x7f]*$/.test(out)||!out.startsWith("%PDF-1.4")||out.slice(xref,xref+4)!=="xref"||offsets.slice(1).some((o,i)=>!out.startsWith(`${i+1} 0 obj\n`,o)))throw Error("PDF byte/xref validation failed");
 return {pdf:out,pages:pages.length,fields:fields.length,objects:objects.length-1,bytes:out.length};
}
const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../public/livros/impeto');
for(const [name,editable] of [['Ficha_Universal_Preenchivel.pdf',true],['Ficha_Universal_Impressao.pdf',false]]){const r=makeSheet(editable);fs.writeFileSync(path.join(dir,name),r.pdf,'ascii');console.log(name,r.pages,'páginas',r.fields,'campos');}
