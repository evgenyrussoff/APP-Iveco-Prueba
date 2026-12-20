/* Iveco V2.2 - salario, incentivos, cierre mensual y WhatsApp */
(()=>{
 const $=id=>document.getElementById(id);
 const isPT=()=>!!(window.I18N&&window.I18N.lang==='pt');
 const LOC=()=>isPT()?'pt-PT':'es-ES';
 const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const fmt=n=>Number(n||0).toLocaleString(LOC(),{minimumFractionDigits:2,maximumFractionDigits:2});
 const fmtEs=n=>Number(n||0).toLocaleString('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2});
 const fmtKm=n=>Math.round(Number(n||0)).toLocaleString(LOC());
 const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

 /* ---------- Traducción al portugués (los datos guardados siempre quedan en español) ---------- */
 const PT={
  'Cierre del mes':'Fecho do mês','📨 Cierre del mes':'📨 Fecho do mês','Periodo salarial':'Período salarial',
  'Añadir incentivo manualmente':'Adicionar incentivo manualmente','Añadir':'Adicionar',
  'Informe Mensual':'Relatório mensal','Generar Informe':'Gerar relatório','Informe mensual':'Relatório mensal','Guardar':'Guardar',
  'Salario e incentivos':'Salário e incentivos','Modificar':'Modificar','Edición activa':'Edição ativa',
  'Salario base diario (€)':'Salário base diário (€)','Dieta Nacional (€)':'Ajuda de custo nacional (€)',
  'Dieta Internacional (€)':'Ajuda de custo internacional (€)','Fin de semana (€)':'Fim de semana (€)',
  'Nombre del destinatario de WhatsApp':'Nome do destinatário do WhatsApp','Número de WhatsApp':'Número de WhatsApp',
  'Atrás':'Voltar','Los importes se guardan por registro para conservar el histórico cuando cambies las tarifas.':'Os valores guardam-se por registo para manter o histórico quando alterares as tarifas.',
  'Incentivos de esta jornada':'Incentivos desta jornada','💶 Estadística del salario':'💶 Estatística do salário','Estadística del salario':'Estatística do salário',
  'Kilómetros por periodos mensuales configurados (por defecto, del día 1 al último día de cada mes).':'Quilómetros por períodos mensais configurados (por defeito, do dia 1 ao último dia de cada mês).',
  'Sin configurar':'Sem configurar','Nombre':'Nome','600 123 456 (España +34)':'600 123 456 (Espanha +34)','Si escribes solo 9 cifras se usará el prefijo de España (+34). Para otro país escribe + y el prefijo.':'Se escreveres só 9 dígitos, será usado o prefixo de Espanha (+34). Para outro país escreve + e o prefixo.','Fecha del incentivo':'Data do incentivo','Enviar informe por WhatsApp':'Enviar relatório por WhatsApp',
  'Dieta Nacional':'Ajuda de custo nacional','Dieta Internacional':'Ajuda de custo internacional','Fin de semana':'Fim de semana','Carga':'Carga','Descarga':'Descarga','Festivo':'Feriado','Anticipo':'Adiantamento',
  'Selecciona incentivo…':'Seleciona incentivo…',' · importe a indicar en informe':' · valor a indicar no relatório',' · cantidad en €':' · quantia em €',
  'Periodo salarial · ':'Período salarial · ','Salario base':'Salário base','días':'dias','Dieta Nacional + Internacional + fines de semana':'Ajudas de custo nacional + internacional + fins de semana',
  'Anticipos':'Adiantamentos','Estimación salario (base + dietas − anticipos)':'Estimativa do salário (base + ajudas de custo − adiantamentos)','Km de camión registrados':'Km de camião registados',
  'Sin incentivos manuales registrados para este mes.':'Sem incentivos manuais registados para este mês.','Sin incentivos añadidos.':'Sem incentivos adicionados.',
  'Importe del anticipo (€):':'Valor do adiantamento (€):','Indica un importe válido':'Indica um valor válido','Selecciona el incentivo':'Seleciona o incentivo','Indica la fecha del incentivo':'Indica a data do incentivo',
  'Informe generado. Puedes revisar o editar los importes de Carga, Descarga y Festivo.':'Relatório gerado. Podes rever ou editar os valores de Carga, Descarga e Feriado.',
  'Informe guardado en estadísticas y copia de seguridad':'Relatório guardado nas estatísticas e na cópia de segurança',
  'Informe provisional guardado (se cerrará automáticamente al acabar el mes)':'Relatório provisório guardado (fecha automaticamente no fim do mês)',
  'Configura el número de WhatsApp en Ajustes → Salario e incentivos':'Configura o número de WhatsApp em Definições → Salário e incentivos',
  'Configuración salarial guardada':'Configuração salarial guardada','Error al abrir Cierre del mes: ':'Erro ao abrir Fecho do mês: ',
  'base':'base','incentivos':'incentivos','Total estimado':'Total estimado','Guardado automático':'Guardado automático','Guardado manual':'Guardado manual','Provisional (mes en curso)':'Provisório (mês em curso)',
  'Ver informe':'Ver relatório','Ver':'Ver','en curso':'em curso','Estás viendo':'Estás a ver','sigue pendiente de enviar':'continua pendente de enviar','Volver a':'Voltar a','Incentivo añadido a':'Incentivo adicionado a',
  'Importe sin definir: configúralo en Ajustes → Salario e incentivos':'Valor por definir: configura-o em Definições → Salário e incentivos','Periodo cerrado: pendiente de generar el informe y enviarlo por WhatsApp.':'Período fechado: pendente de gerar o relatório e enviá-lo por WhatsApp.','ya cuenta en segundo plano':'já conta em segundo plano','acumulados hasta hoy':'acumulados até hoje','Periodos pendientes':'Períodos pendentes',
  'Informe guardado en estadísticas (sigue pendiente de enviar por WhatsApp)':'Relatório guardado nas estatísticas (continua pendente de enviar por WhatsApp)','Informe provisional guardado (el mes sigue en curso)':'Relatório provisório guardado (o mês continua em curso)',
  'Informe generado. Revísalo y pulsa de nuevo "WhatsApp" para enviarlo.':'Relatório gerado. Revê-o e carrega de novo em "WhatsApp" para o enviar.','Informe enviado. Ahora se muestra':'Relatório enviado. Agora mostra-se','Informe enviado (el mes sigue en curso)':'Relatório enviado (o mês continua em curso)',
  'Número de WhatsApp no válido. Escribe 9 cifras (España +34) o el prefijo con +':'Número de WhatsApp inválido. Escreve 9 dígitos (Espanha +34) ou o prefixo com +','El informe tiene importes sin rellenar (____ €). ¿Enviar igualmente?':'O relatório tem valores por preencher (____ €). Enviar mesmo assim?',
  'Enviado por WhatsApp':'Enviado por WhatsApp','Guardado · pendiente de enviar':'Guardado · pendente de enviar','Reenviar por WhatsApp':'Reenviar por WhatsApp','Edita el informe antes de enviarlo':'Edita o relatório antes de o enviar','Cancelar':'Cancelar','Enviar por WhatsApp':'Enviar por WhatsApp','El informe está vacío':'O relatório está vazio','Informe reenviado por WhatsApp':'Relatório reenviado por WhatsApp','Elegir fecha':'Escolher data','Salario acumulado por día':'Salário acumulado por dia','Este periodo aún no ha empezado.':'Este período ainda não começou.','Acumulado hasta':'Acumulado até','Día':'Dia','Jornada':'Jornada','Acumulado':'Acumulado','Aún no hay cierres salariales guardados.':'Ainda não há fechos salariais guardados.'
 };
 const T=s=>(isPT()&&PT[s])||s;

 const INCENTIVES=['Dieta Nacional','Dieta Internacional','Fin de semana','Carga','Descarga','Festivo','Anticipo'];
 const VARIABLE=new Set(['Carga','Descarga','Festivo']),DEDUCT='Anticipo',DAILY_DEFAULT=55.4;
 const defaults={baseSalary:DAILY_DEFAULT,kmRate:0,whatsAppName:'',whatsAppNumber:'',email:'',manualWeekends:[],manualItems:[],rates:[],archives:[],moneyRates:{}};
 const P=()=>{
  const cur=Object.assign({},defaults,state.payroll||{});
  cur.archives=Array.isArray(cur.archives)?cur.archives:[];
  cur.manualItems=Array.isArray(cur.manualItems)?cur.manualItems:[];
  cur.rates=Array.isArray(cur.rates)?cur.rates:[];
  cur.moneyRates=Object.assign({'Dieta Nacional':0,'Dieta Internacional':0,'Fin de semana':0},cur.moneyRates||{});
  state.payroll=cur;return cur;
 };

 /* ---------- Periodos: mes natural (día 1 al 30/31) ---------- */
 const period=(date=new Date())=>{const s=new Date(date.getFullYear(),date.getMonth(),1),e=new Date(date.getFullYear(),date.getMonth()+1,0,23,59,59,999);return {start:s,end:e,key:iso(s)}};
 const monthLabel=key=>cap(new Date(key+'T12:00:00').toLocaleDateString(LOC(),{month:'long',year:'numeric'}));
 const inPeriod=(v,p)=>!!v&&String(v).slice(0,10)>=iso(p.start)&&String(v).slice(0,10)<=iso(p.end);
 const previousPeriod=p=>period(new Date(p.start.getFullYear(),p.start.getMonth(),0));
 const daysFromStart=(d,p)=>Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(p.start.getFullYear(),p.start.getMonth(),p.start.getDate()))/86400000);
 const baseDaily=()=>{const b=Number(P().baseSalary);return Number.isFinite(b)&&b>=0&&P().baseSalary!==''?b:DAILY_DEFAULT};

 /* ---------- Cálculo ---------- */
 function allJourneys(p){return (state.journeys||[]).filter(j=>j.status==='CLOSED'&&j.endDate&&inPeriod(String(j.endDate).slice(0,10),p))}
 function allItems(p){
  const journey=allJourneys(p).flatMap(j=>(j.payrollItems||[]).map(x=>({...x,source:x.source||'journey'})));
  const manual=P().manualItems.filter(x=>inPeriod(x.date,p));
  return [...journey,...manual];
 }
 const itemName=x=>x.label||x.type||'Incentivo';
 const rateOf=label=>Number(P().moneyRates[label]||0);
 function totals(p){
  const js=allJourneys(p),all=allItems(p),truck=js.reduce((n,j)=>n+Number(j.kmDay||0),0);
  let dietas=0,advance=0;const byDate={},counts={dn:0,di:0,fs:0};let missingRate=false;
  const add=(d,k,v)=>{if(!d)return;const day=String(d).slice(0,10);(byDate[day]=byDate[day]||{allow:0,adv:0})[k]+=v};
  all.forEach(x=>{
   const name=itemName(x);
   if(name==='Dieta Nacional'||name==='Dieta Internacional'){const v=Number(x.amount)||rateOf(name);dietas+=v;add(x.date,'allow',v);if(name==='Dieta Nacional')counts.dn++;else counts.di++;if(!v)missingRate=true}
   if(name===DEDUCT){const v=Number(x.amount||0);advance+=v;add(x.date,'adv',v)}
  });
  // Fin de semana: un único importe por fecha, aunque se haya añadido desde la jornada y a mano.
  const weekendMap=new Map();
  all.filter(x=>itemName(x)==='Fin de semana'&&x.date).forEach(x=>{const prev=weekendMap.get(x.date);const amt=Number(x.amount)||rateOf('Fin de semana');if(prev===undefined||amt>prev)weekendMap.set(x.date,amt)});
  const weekends=[...weekendMap.keys()].sort(),weekendTotal=[...weekendMap.values()].reduce((a,b)=>a+b,0);weekendMap.forEach((v,d)=>{add(d,'allow',v);if(!v)missingRate=true});counts.fs=weekendMap.size;
  const allowances=dietas+weekendTotal;
  return {js,all,truck,allowances,advance,weekends,byDate,counts,missingRate,hasData:js.length>0||all.length>0};
 }

 /* ---------- Archivo de cierres (provisional hasta que acaba el mes) ---------- */
 const archives=()=>P().archives;
 const isSent=a=>!!a.sentAt;
 const isEnded=a=>a.end<iso(new Date());
 // Un periodo terminado sigue siendo el que se muestra hasta que su informe se genera Y se envía por WhatsApp.
 // Mientras tanto el mes nuevo se sigue contando en segundo plano.
 function pendingPeriods(){
  const now=new Date(),cur=period(now),out=[];
  let p=period(new Date(cur.start.getFullYear(),cur.start.getMonth()-3,1));
  while(p.start<cur.start){
   if(totals(p).hasData&&!archives().some(a=>a.periodKey===p.key&&isSent(a)))out.push(p);
   p=period(new Date(p.start.getFullYear(),p.start.getMonth()+1,1));
  }
  return out;
 }
 let viewKey='';   // periodo elegido a mano con el botón "Ver mes en curso / Volver al pendiente"
 function activePeriod(){
  if(viewKey){
   const cur=period();if(viewKey===cur.key)return cur;
   const pend=pendingPeriods().find(x=>x.key===viewKey);if(pend)return pend;
   viewKey='';
  }
  return pendingPeriods()[0]||period();
 }
 function refreshClose(){const b=$('payrollReportText');if(b)b.value='';reportKey='';renderSummary();renderDaily();renderManualList()}
 function buildRecord(p,text,source,final){
  const t=totals(p),days=p.end.getDate(),base=baseDaily()*days;
  return {schema:4,periodKey:p.key,label:p.key,start:iso(p.start),end:iso(p.end),savedAt:new Date().toISOString(),source,final,
   totals:{baseSalary:base,money:t.allowances,advance:t.advance,estimatedTotal:base+t.allowances-t.advance,truck:t.truck,totalKm:t.truck},reportText:text||reportText(p)};
 }
 function archive(p,text,source='manual'){
  const final=p.end<new Date();
  const existing=archives().find(x=>x.periodKey===p.key);
  if(existing&&isSent(existing))return existing;   // un informe ya enviado queda cerrado
  const rec=buildRecord(p,text,source,final);
  if(existing)Object.assign(existing,rec);else P().archives.push(rec);
  saveState();return existing||rec;
 }
 // Marca el informe como enviado por WhatsApp. Solo cierra el periodo si este ya ha terminado.
 function markSent(rec){
  const now=new Date().toISOString();rec.lastSentAt=now;rec.sentVia='whatsapp';
  if(isEnded(rec)){rec.sentAt=now;rec.final=true}
  saveState();
 }
 // Cierres guardados con versiones anteriores (sin "schema"): ya estaban cerrados, no deben aparecer como pendientes.
 function migrateSent(){
  let ch=false;
  archives().forEach(a=>{if(!a.schema&&!a.sentAt&&a.final!==false&&isEnded(a)){a.sentAt=a.savedAt||new Date().toISOString();ch=true}});
  if(ch)saveState();
 }
 function purgeEmptyAuto(){
  const list=archives(),keep=list.filter(a=>!(a.source==='automatico'&&!totals(period(new Date(a.start+'T12:00:00'))).hasData));
  if(keep.length!==list.length){P().archives=keep;saveState()}
 }

 /* ---------- Número de WhatsApp: por defecto España (+34) ---------- */
 function normalizePhone(raw){
  const s=String(raw||'').trim();if(!s)return '';
  const intl=s.startsWith('+')||s.startsWith('00');
  let d=s.replace(/\D/g,'');if(s.startsWith('00'))d=d.slice(2);
  if(intl)return d.length>=8&&d.length<=15?d:'';
  if(d.length===9)return '34'+d;                     // solo 9 cifras → número español
  if(d.length===11&&d.startsWith('34'))return d;     // 34 + 9 cifras
  if(d.length>9&&d.length<=15)return d;              // ya trae prefijo de país
  return '';
 }
 function formatPhone(n){return n.startsWith('34')&&n.length===11?`+34 ${n.slice(2,5)} ${n.slice(5,8)} ${n.slice(8)}`:'+'+n}
 function whatsappTarget(){
  const n=normalizePhone(P().whatsAppNumber);
  if(!n){toast(P().whatsAppNumber?T('Número de WhatsApp no válido. Escribe 9 cifras (España +34) o el prefijo con +'):T('Configura el número de WhatsApp en Ajustes → Salario e incentivos'));return ''}
  return n;
 }
 function openWhatsApp(number,text){window.open('https://wa.me/'+number+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')}
 function confirmBlanks(text){return !text.includes('____')||confirm(T('El informe tiene importes sin rellenar (____ €). ¿Enviar igualmente?'))}

 /* ---------- Pantalla Cierre del mes ---------- */
 let reportKey='';
 function allowanceDetail(t){
  const c=t.counts;if(!(c.dn||c.di||c.fs))return '';
  return `<small class="pay-detail">${c.dn} ${T('Dieta Nacional')} · ${c.di} ${T('Dieta Internacional')} · ${c.fs} ${T('Fin de semana')}</small>`+(t.missingRate?`<small class="pay-warn">⚠ ${T('Importe sin definir: configúralo en Ajustes → Salario e incentivos')}</small>`:'');
 }
 function renderSummary(){
  const p=activePeriod(),t=totals(p),days=p.end.getDate(),base=baseDaily();
  const s=$('payrollPeriodTitle'),r=$('payrollPeriodRange'),sum=$('payrollSummary');
  if(s)s.textContent=T('Periodo salarial · ')+monthLabel(p.key);
  if(r)r.textContent=`${p.start.toLocaleDateString(LOC())} – ${p.end.toLocaleDateString(LOC())}`;
  const note=$('payrollPendingNote');
  if(note){
   const pend=pendingPeriods(),cur=period(),isPend=pend.some(x=>x.key===p.key),isCur=p.key===cur.key;
   if(isPend){
    const rows=dailyRows(cur),acc=rows.length?rows[rows.length-1].acc:0;
    note.innerHTML=`<span>⏳ ${T('Periodo cerrado: pendiente de generar el informe y enviarlo por WhatsApp.')} ${monthLabel(cur.key)} ${T('ya cuenta en segundo plano')}: ${fmt(acc)} € ${T('acumulados hasta hoy')}.`+(pend.length>1?` ${T('Periodos pendientes')}: ${pend.length}.`:'')+`</span><button type="button" class="period-change-btn payroll-view-btn" data-view="${cur.key}">${T('Ver')} ${monthLabel(cur.key)} (${T('en curso')})</button>`;
    note.hidden=false;
   }else if(isCur&&pend.length){
    note.innerHTML=`<span>ℹ️ ${T('Estás viendo')} ${monthLabel(cur.key)} (${T('en curso')}). ${monthLabel(pend[0].key)} ${T('sigue pendiente de enviar')}.</span><button type="button" class="period-change-btn payroll-view-btn" data-view="">${T('Volver a')} ${monthLabel(pend[0].key)}</button>`;
    note.hidden=false;
   }else{note.hidden=true;note.innerHTML=''}
   const vb=note.querySelector('[data-view]');
   if(vb)vb.onclick=()=>{viewKey=vb.dataset.view;refreshClose()};
  }
  if(sum)sum.innerHTML=`<div><span>${T('Salario base')} (${days} ${T('días')} × ${fmt(base)} €)</span><strong>${fmt(days*base)} €</strong></div>`+
   `<div><span>${T('Dieta Nacional + Internacional + fines de semana')}</span><strong>${fmt(t.allowances)} €</strong>${allowanceDetail(t)}</div>`+
   `<div><span>${T('Anticipos')}</span><strong>− ${fmt(t.advance)} €</strong></div>`+
   `<div><span>${T('Estimación salario (base + dietas − anticipos)')}</span><strong>${fmt(days*base+t.allowances-t.advance)} €</strong></div>`+
   `<div><span>${T('Km de camión registrados')}</span><strong>${fmtKm(t.truck)} km</strong></div>`;
 }
 /* Salario acumulado día a día: base diaria × días transcurridos + incentivos − anticipos hasta ese día. */
 function dailyRows(p){
  const t=totals(p),base=baseDaily(),last=p.end.getDate(),now=new Date();
  const upto=now<p.start?0:(now<=p.end?now.getDate():last);
  const km={},jn={};
  t.js.forEach(j=>{const d=String(j.endDate).slice(0,10);km[d]=(km[d]||0)+Number(j.kmDay||0);jn[d]=(jn[d]||0)+1});
  const rows=[];let acc=0;
  for(let d=1;d<=upto;d++){
   const key=iso(new Date(p.start.getFullYear(),p.start.getMonth(),d)),x=t.byDate[key]||{allow:0,adv:0};
   acc+=base+x.allow-x.adv;
   rows.push({day:d,key,km:km[key]||0,journeys:jn[key]||0,allow:x.allow,adv:x.adv,base,acc});
  }
  return rows;
 }
 function renderDaily(){
  const box=$('payrollDaily');if(!box)return;
  const p=activePeriod(),rows=dailyRows(p),title=$('payrollDailyTitle');
  if(title)title.textContent=T('Salario acumulado por día');
  if(!rows.length){box.innerHTML=`<small class="note">${T('Este periodo aún no ha empezado.')}</small>`;return}
  const cur=rows[rows.length-1];
  const head=`<div class="pd-today"><span>${T('Acumulado hasta')} ${new Date(cur.key+'T12:00:00').toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit'})}</span><strong>${fmt(cur.acc)} €</strong></div>`;
  const labels=`<div class="pd-row pd-head"><span>${T('Día')}</span><span>${T('Jornada')}</span><span>${T('Incentivos')}</span><span>${T('Acumulado')}</span></div>`;
  const body=rows.slice().reverse().map(r=>{
   const d=new Date(r.key+'T12:00:00'),dn=cap(d.toLocaleDateString(LOC(),{weekday:'short'}).replace('.',''));
   const inc=(r.allow||r.adv)?`${r.allow?'+'+fmt(r.allow)+' €':''}${r.adv?' −'+fmt(r.adv)+' €':''}`:'—';
   return `<div class="pd-row${r.journeys?' pd-work':''}"><span>${dn} ${String(r.day).padStart(2,'0')}</span><span>${r.journeys?'🚛 '+fmtKm(r.km)+' km':'—'}</span><span>${inc.trim()}</span><strong>${fmt(r.acc)} €</strong></div>`;
  }).join('');
  box.innerHTML=head+`<div class="pd-list">${labels}${body}</div>`;
 }
 function renderManualList(){
  const el=$('manualPayrollItems');if(!el)return;
  const p=activePeriod(),items=P().manualItems.filter(x=>inPeriod(x.date,p));
  el.innerHTML=items.map(x=>`<div class="payroll-item-row"><span>${esc(T(itemName(x)))} · ${x.date?new Date(x.date+'T12:00:00').toLocaleDateString(LOC()):''}${itemName(x)===DEDUCT?' — '+fmt(x.amount)+' €':''}</span><button type="button" data-manual-remove="${esc(x.id)}">×</button></div>`).join('')||`<small class="note">${T('Sin incentivos manuales registrados para este mes.')}</small>`;
  el.querySelectorAll('[data-manual-remove]').forEach(b=>b.onclick=()=>{P().manualItems=P().manualItems.filter(x=>x.id!==b.dataset.manualRemove);saveState();renderManualList();renderSummary();renderDaily()});
 }
 /* Campo de fecha: texto visible "Elegir fecha" y fecha elegida (el input nativo queda transparente encima). */
 function refreshDatePick(){
  const input=$('manualPayrollDate'),txt=$('manualPayrollDateText'),wrap=$('manualPayrollDateWrap');if(!input||!txt)return;
  const v=input.value;txt.textContent=v?new Date(v+'T12:00:00').toLocaleDateString(LOC(),{day:'2-digit',month:'2-digit',year:'numeric'}):T('Elegir fecha');wrap.classList.toggle('has-value',!!v);
 }
 // El informe es el mensaje que se envía a la empresa: siempre en español.
 function reportText(p=activePeriod()){
  const t=totals(p),name=(P().whatsAppName||'').trim();
  const lines=[`Buenos días${name?' '+name:''}! Según mis cálculos tengo:`,''];
  const count=label=>t.all.filter(x=>itemName(x)===label).length;
  [['Dieta Nacional',count('Dieta Nacional')],['Dieta Internacional',count('Dieta Internacional')]].forEach(([l,n])=>{if(n)lines.push(`${l} × ${n} ${n===1?'día':'días'}`)});
  if(t.weekends.length)lines.push('Fines de semana fuera: '+t.weekends.map(d=>new Date(d+'T12:00:00').toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit'})).join(', '));
  ['Carga','Descarga','Festivo'].forEach(label=>t.all.filter(x=>itemName(x)===label).sort((a,b)=>(a.date||'').localeCompare(b.date||'')).forEach(x=>lines.push(`${label} · ${x.date?new Date(x.date+'T12:00:00').toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit'}):'fecha sin indicar'}: ____ €`)));
  t.all.filter(x=>itemName(x)===DEDUCT).forEach(x=>lines.push(`- ${fmtEs(x.amount)} € de Anticipo`));
  lines.push('','Un saludo');return lines.join('\n');
 }
 function renderSelect(el){if(!el)return;el.innerHTML=`<option value="">${T('Selecciona incentivo…')}</option>`+INCENTIVES.map(x=>`<option value="${x}">${T(x)}${VARIABLE.has(x)?T(' · importe a indicar en informe'):x===DEDUCT?T(' · cantidad en €'):''}</option>`).join('')}
 function askAdvance(){const val=prompt(T('Importe del anticipo (€):'));if(val===null)return null;const n=Math.max(0,Number(String(val).replace(',','.'))||0);if(!n){toast(T('Indica un importe válido'));return null}return n}
 function amountFor(label){if(label===DEDUCT)return askAdvance();return VARIABLE.has(label)?0:rateOf(label)}

 /* ---------- Incentivos en Fin de Jornada ---------- */
 window.__ivecoPendingIncentives=[];
 function renderJourneyItems(){
  const el=$('finishPayrollItems');if(!el)return;
  const list=window.__ivecoPendingIncentives||[];
  el.innerHTML=list.map(x=>`<div class="payroll-item-row"><span>${esc(T(x.label))}${x.date?' · '+new Date(x.date+'T12:00:00').toLocaleDateString(LOC()):''}${x.label===DEDUCT?' — '+fmt(x.amount)+' €':''}</span><button type="button" data-pending-remove="${esc(x.id)}">×</button></div>`).join('')||`<small class="note">${T('Sin incentivos añadidos.')}</small>`;
  el.querySelectorAll('[data-pending-remove]').forEach(b=>b.onclick=()=>{window.__ivecoPendingIncentives=(window.__ivecoPendingIncentives||[]).filter(x=>x.id!==b.dataset.pendingRemove);renderJourneyItems()});
 }
 function addJourneyItem(){
  const label=$('finishPayrollSelect')?.value;if(!label)return;
  const date=$('finishDate')?.value.slice(0,10)||iso(new Date());
  const amount=amountFor(label);if(amount===null)return;
  window.__ivecoPendingIncentives.push({id:uid('INC'),label,kind:'payroll',amount,date,source:'journey'});
  renderJourneyItems();$('finishPayrollSelect').value='';
 }

 /* ---------- Apertura de pantallas ---------- */
 function open(){viewKey='';renderSummary();renderDaily();renderManualList();const r=$('payrollReportText');if(r)r.value='';reportKey='';show('monthlyCloseScreen')}
 function renderSalaryHistory(){
  const list=$('salaryHistoryList');if(!list)return;
  const sorted=archives().slice().sort((a,b)=>b.periodKey.localeCompare(a.periodKey));
  list.innerHTML=sorted.map((a,i)=>{
   const tt=a.totals||{},total=tt.estimatedTotal!==undefined?tt.estimatedTotal:(tt.baseSalary||0)+(tt.money||0)-(tt.advance||0);
   const when=a.sentAt?new Date(a.sentAt).toLocaleDateString(LOC()):'';
   const state_=a.sentVia==='whatsapp'&&a.sentAt?`${T('Enviado por WhatsApp')} · ${when}`:!isEnded(a)?T('Provisional (mes en curso)'):!a.sentAt?T('Guardado · pendiente de enviar'):a.source==='automatico'?T('Guardado automático'):T('Guardado manual');
   const resend=i===0?`<button type="button" class="period-change-btn salary-resend-btn" data-resend="${esc(a.periodKey)}">📲 ${T('Reenviar por WhatsApp')}</button><div class="salary-resend-panel" id="salaryResendPanel" hidden><label>${T('Edita el informe antes de enviarlo')}<textarea id="salaryResendText" rows="9"></textarea></label><div class="form-actions"><button type="button" class="cancel-btn" data-keep id="salaryResendCancel">${T('Cancelar')}</button><button type="button" class="save-btn" data-keep id="salaryResendSend">${T('Enviar por WhatsApp')}</button></div></div>`:'';
   return `<div class="consumption-month-row"><strong>${esc(monthLabel(a.periodKey))}</strong><span>${fmt(tt.baseSalary||0)} € ${T('base')} · ${fmt(tt.money||0)} € ${T('incentivos')}</span><small>${T('Total estimado')}: ${fmt(total)} € · ${state_}</small><details><summary>${T('Ver informe')}</summary><pre>${esc(a.reportText||'')}</pre></details>${resend}</div>`;
  }).join('')||`<p>${T('Aún no hay cierres salariales guardados.')}</p>`;
  const btn=list.querySelector('[data-resend]');
  if(btn){
   const panel=$('salaryResendPanel'),box=$('salaryResendText');
   btn.onclick=()=>{const rec=archives().find(x=>x.periodKey===btn.dataset.resend);if(!rec)return;box.value=rec.reportText||'';panel.hidden=!panel.hidden;if(!panel.hidden)box.focus()};
   $('salaryResendCancel').onclick=()=>{panel.hidden=true};
   $('salaryResendSend').onclick=()=>{
    const rec=archives().find(x=>x.periodKey===btn.dataset.resend);if(!rec)return;
    const number=whatsappTarget();if(!number)return;
    const text=box.value.trim();if(!text){toast(T('El informe está vacío'));return}
    if(!confirmBlanks(text))return;
    rec.reportText=text;openWhatsApp(number,text);markSent(rec);   // se guarda la versión editada
    panel.hidden=true;renderSalaryHistory();renderSummary();renderDaily();toast(T('Informe reenviado por WhatsApp'));
   };
  }
 }

 /* ---------- Eventos ---------- */
 // Captura: ningún otro manejador de clic puede impedir abrir Cierre del mes.
 document.addEventListener('click',e=>{const b=e.target.closest?.('#monthlyCloseBtn');if(!b)return;e.preventDefault();e.stopImmediatePropagation();try{open()}catch(err){console.error(err);toast(T('Error al abrir Cierre del mes: ')+(err?.message||''))}},true);
 $('finishBtn')?.addEventListener('click',()=>{window.__ivecoPendingIncentives=[];renderJourneyItems()});
 renderSelect($('finishPayrollSelect'));renderSelect($('manualPayrollSelect'));
 $('addFinishPayrollItem')?.addEventListener('click',addJourneyItem);
 // Si el cierre falla (p. ej. km finales inválidos) los incentivos no se duplican: la jornada abierta siempre refleja la lista actual.
 $('finishForm')?.addEventListener('submit',()=>{const j=(state.journeys||[]).find(x=>x.status==='OPEN');if(j)j.payrollItems=(window.__ivecoPendingIncentives||[]).map(x=>({...x}))},true);
 $('manualPayrollDate')?.addEventListener('input',refreshDatePick);$('manualPayrollDate')?.addEventListener('change',refreshDatePick);
 $('manualPayrollDateWrap')?.addEventListener('click',()=>{try{$('manualPayrollDate').showPicker?.()}catch(e){}});
 $('addManualPayrollItem')?.addEventListener('click',()=>{
  const label=$('manualPayrollSelect')?.value,date=$('manualPayrollDate')?.value;
  if(!label){toast(T('Selecciona el incentivo'));return}
  if(!date){toast(T('Indica la fecha del incentivo'));return}
  const amount=amountFor(label);if(amount===null)return;
  P().manualItems.push({id:uid('MAN'),label,kind:'payroll',amount,date,source:'manual'});
  saveState();$('manualPayrollSelect').value='';$('manualPayrollDate').value='';refreshDatePick();renderManualList();renderSummary();renderDaily();
  const target=period(new Date(date+'T12:00:00'));if(target.key!==activePeriod().key)toast(`${T('Incentivo añadido a')} ${monthLabel(target.key)}`);refreshDatePick();
 });
 $('generatePayrollReportBtn')?.addEventListener('click',()=>{const p=activePeriod();$('payrollReportText').value=reportText(p);reportKey=p.key;toast(T('Informe generado. Puedes revisar o editar los importes de Carga, Descarga y Festivo.'))});
 $('savePayrollReportBtn')?.addEventListener('click',()=>{
  const p=activePeriod(),box=$('payrollReportText'),typed=box.value.trim();
  const txt=(typed&&reportKey===p.key)?typed:reportText(p);
  const rec=archive(p,txt,'manual');
  renderSummary();renderDaily();renderManualList();
  toast(isEnded(rec)?T('Informe guardado en estadísticas (sigue pendiente de enviar por WhatsApp)'):T('Informe provisional guardado (el mes sigue en curso)'));
 });
 $('sendPayrollWhatsAppBtn')?.addEventListener('click',()=>{
  const number=whatsappTarget();if(!number)return;
  const p=activePeriod(),box=$('payrollReportText');
  // Primero hay que generar el informe (y revisar/rellenar importes); después se envía.
  if(!box.value.trim()||reportKey!==p.key){box.value=reportText(p);reportKey=p.key;toast(T('Informe generado. Revísalo y pulsa de nuevo "WhatsApp" para enviarlo.'));return}
  const text=box.value.trim();
  if(!confirmBlanks(text))return;
  const rec=archive(p,text,'manual');
  openWhatsApp(number,text);
  markSent(rec);
  if(isEnded(rec))viewKey='';
  const next=activePeriod();
  if(next.key!==p.key||isEnded(rec)){box.value='';reportKey=''}
  renderSummary();renderDaily();renderManualList();
  toast(isEnded(rec)?`${T('Informe enviado. Ahora se muestra')} ${monthLabel(next.key)}.`:T('Informe enviado (el mes sigue en curso)'));
 });

 /* ---------- Ajustes: salario e incentivos ---------- */
 const salaryFields=()=>[$('payrollBaseSalary'),$('rateNational'),$('rateInternational'),$('rateWeekend'),$('payrollWhatsAppName'),$('payrollWhatsAppNumber')];
 function setEdit(active){salaryFields().forEach(el=>{if(active)el?.removeAttribute('readonly');else el?.setAttribute('readonly','readonly')});const m=$('modifyPayrollSettings');m.disabled=active;m.textContent=active?T('Edición activa'):T('Modificar')}
 function loadSettings(){const p=P();$('payrollBaseSalary').value=p.baseSalary;$('rateNational').value=p.moneyRates['Dieta Nacional']||'';$('rateInternational').value=p.moneyRates['Dieta Internacional']||'';$('rateWeekend').value=p.moneyRates['Fin de semana']||'';$('payrollWhatsAppName').value=p.whatsAppName||'';$('payrollWhatsAppNumber').value=p.whatsAppNumber||'';setEdit(false)}
 $('openPayrollSettingsBtn')?.addEventListener('click',()=>{loadSettings();show('payrollSettingsScreen')});
 $('modifyPayrollSettings')?.addEventListener('click',()=>setEdit(true));
 $('payrollSettingsBack')?.addEventListener('click',()=>show('settingsScreen'));
 $('payrollSettingsBackTop')?.addEventListener('click',()=>show('settingsScreen'));
 $('savePayrollSettings')?.addEventListener('click',()=>{
  const p=P(),raw=$('payrollBaseSalary').value.trim();
  p.baseSalary=(raw===''||!Number.isFinite(Number(raw)))?DAILY_DEFAULT:Math.max(0,Number(raw));
  [['Dieta Nacional','rateNational'],['Dieta Internacional','rateInternational'],['Fin de semana','rateWeekend']].forEach(([key,id])=>{p.moneyRates[key]=Math.max(0,Number($(id).value)||0)});
  const phoneRaw=$('payrollWhatsAppNumber').value.trim(),phone=normalizePhone(phoneRaw);
  if(phoneRaw&&!phone){toast(T('Número de WhatsApp no válido. Escribe 9 cifras (España +34) o el prefijo con +'));return}
  p.whatsAppName=$('payrollWhatsAppName').value.trim();p.whatsAppNumber=phone?formatPhone(phone):'';$('payrollWhatsAppNumber').value=p.whatsAppNumber;
  p.rates.push({date:iso(new Date()),baseSalary:p.baseSalary,moneyRates:{...p.moneyRates}});
  saveState();setEdit(false);toast(T('Configuración salarial guardada'));
 });

 /* ---------- Estadística del salario ---------- */
 $('salaryHistoryBtn')?.addEventListener('click',()=>{renderSalaryHistory();show('salaryHistoryScreen')});
 $('salaryHistoryBack')?.addEventListener('click',()=>show('statsScreen'));

 /* ---------- Idioma (español / portugués) para los textos de esta pantalla ---------- */
 const originals=new WeakMap(),attrOriginals=new WeakMap();
 const ROOTS=['#monthlyCloseScreen','#payrollSettingsScreen','#salaryHistoryScreen','#finishPayrollEntry','#openPayrollSettingsBtn','#monthlyCloseBtn','#salaryHistoryBtn','#kilometresHistoryNote'];
 function translateStatic(){
  const pt=isPT();
  ROOTS.forEach(sel=>{
   const root=document.querySelector(sel);if(!root)return;
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];let n;while((n=walker.nextNode()))nodes.push(n);
   nodes.forEach(node=>{
    if(originals.has(node)){const es=originals.get(node);const target=pt&&PT[es]?PT[es]:es;node.nodeValue=node.nodeValue.replace(/\S[\s\S]*\S|\S/,target);return}
    const key=node.nodeValue.trim();
    if(pt&&PT[key]){originals.set(node,key);node.nodeValue=node.nodeValue.replace(key,PT[key])}
   });
   [root,...root.querySelectorAll('[placeholder],[aria-label]')].forEach(el=>{
    ['placeholder','aria-label'].forEach(a=>{
     if(!el.hasAttribute||!el.hasAttribute(a))return;
     const store=attrOriginals.get(el)||{};if(!(a in store))store[a]=el.getAttribute(a);attrOriginals.set(el,store);
     const es=store[a];el.setAttribute(a,pt&&PT[es]?PT[es]:es);
    });
   });
  });
 }
 function refreshLanguage(){
  translateStatic();refreshDatePick();renderSelect($('finishPayrollSelect'));renderSelect($('manualPayrollSelect'));renderJourneyItems();
  const active=document.querySelector('.screen.active')?.id;
  if(active==='monthlyCloseScreen'){renderSummary();renderDaily();renderManualList()}
  if(active==='salaryHistoryScreen')renderSalaryHistory();
  if(active==='payrollSettingsScreen')setEdit($('modifyPayrollSettings').disabled);
 }
 $('languageSelect')?.addEventListener('change',()=>setTimeout(refreshLanguage,0));

 P();purgeEmptyAuto();migrateSent();renderJourneyItems();refreshLanguage();
})();
