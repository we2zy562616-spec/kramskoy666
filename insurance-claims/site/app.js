const STORAGE_KEY = 'insurance-claims-demo-v1';
const initialClaims = [
  {id:'СК-1001',client:'Иванов Иван',type:'Автострахование',date:'2026-12-02',amount:85000,status:'На рассмотрении'},
  {id:'СК-1002',client:'Петрова Анна',type:'Имущество',date:'2026-11-28',amount:42000,status:'Одобрено'},
  {id:'СК-1003',client:'Сидоров Максим',type:'Здоровье',date:'2026-11-21',amount:17500,status:'Отклонено'}
];
let claims;
try { claims = JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialClaims; } catch { claims = initialClaims; }
const $ = id => document.getElementById(id);
const money = value => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(value) + ' ₽';
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(claims)); render(); }
function render(){
  $('total-count').textContent = claims.length;
  $('pending-count').textContent = claims.filter(c=>c.status==='На рассмотрении').length;
  $('approved-count').textContent = claims.filter(c=>c.status==='Одобрено').length;
  $('total-amount').textContent = money(claims.reduce((sum,c)=>sum+Number(c.amount||0),0));
  const query = $('search').value.trim().toLowerCase();
  const status = $('status-filter').value;
  const filtered = claims.filter(c=>(status==='all'||c.status===status) && (c.client.toLowerCase().includes(query)||c.id.toLowerCase().includes(query)));
  $('claims-body').innerHTML = filtered.map(c=>{
    const cls = c.status==='Одобрено'?'approved':c.status==='Отклонено'?'rejected':'pending';
    return `<tr><td class="claim-id">${escapeHtml(c.id)}</td><td>${escapeHtml(c.client)}</td><td>${escapeHtml(c.type)}</td><td>${escapeHtml(c.date)}</td><td>${money(Number(c.amount))}</td><td><span class="status ${cls}">${escapeHtml(c.status)}</span></td><td><button class="row-action" data-delete="${escapeHtml(c.id)}" title="Удалить запись">Удалить</button></td></tr>`;
  }).join('');
  $('empty-state').classList.toggle('hidden',filtered.length!==0);
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
const dialog = $('claim-dialog');
function openDialog(){ $('claim-form').reset(); $('claim-form').elements.date.value = new Date().toISOString().slice(0,10); dialog.showModal(); }
$('open-form').addEventListener('click',openDialog);
$('close-form').addEventListener('click',()=>dialog.close());
$('cancel-form').addEventListener('click',()=>dialog.close());
$('search').addEventListener('input',render);
$('status-filter').addEventListener('change',render);
$('claims-body').addEventListener('click',event=>{
  const id=event.target.dataset.delete;
  if(id && confirm(`Удалить запись ${id}?`)){claims=claims.filter(c=>c.id!==id);save();}
});
$('claim-form').addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const next=1001+claims.reduce((max,c)=>Math.max(max,Number(c.id.replace(/\D/g,''))-1000),0);
  claims.unshift({id:`СК-${next}`,client:form.get('client').trim(),type:form.get('type'),date:form.get('date'),amount:Number(form.get('amount')),status:'На рассмотрении',description:form.get('description').trim()});
  save();dialog.close();
});
render();
