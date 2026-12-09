const storageKey = 'masroofati-transactions-v1';
const list = document.querySelector('#transactionList');
const empty = document.querySelector('#emptyState');
const dialog = document.querySelector('#transactionDialog');
const form = document.querySelector('#transactionForm');
const monthPicker = document.querySelector('#monthPicker');
let transactions = loadTransactions();
let selectedMonth = new Date().toISOString().slice(0, 7);
const money = new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 });
const icons = { 'طعام ومشروبات':'🍽️','مواصلات':'🚗','المنزل':'🏠','تسوق':'🛍️','صحة':'💊','ترفيه':'🎟️','راتب':'💼','أخرى':'📌' };
function loadTransactions(){ try { return JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { return []; } }
function save(){ localStorage.setItem(storageKey, JSON.stringify(transactions)); }
function formatAmount(value){ return `${money.format(value)} ج.م`; }
function render(){
  const monthItems = transactions.filter(item => item.date.slice(0,7) === selectedMonth);
  const income = monthItems.filter(item=>item.type==='income').reduce((sum,item)=>sum+item.amount,0);
  const expense = monthItems.filter(item=>item.type==='expense').reduce((sum,item)=>sum+item.amount,0);
  document.querySelector('#balance').textContent = formatAmount(income-expense);
  document.querySelector('#incomeTotal').textContent = formatAmount(income);
  document.querySelector('#expenseTotal').textContent = formatAmount(expense);
  document.querySelector('#monthLabel').textContent = selectedMonth === new Date().toISOString().slice(0,7) ? 'هذا الشهر' : new Intl.DateTimeFormat('ar-EG',{month:'long',year:'numeric'}).format(new Date(`${selectedMonth}-01`));
  document.querySelector('#transactionCount').textContent = `${money.format(monthItems.length)} ${monthItems.length===1?'عملية':'عمليات'}`;
  list.replaceChildren();
  empty.hidden = monthItems.length > 0;
  for(const item of [...monthItems].sort((a,b)=>b.date.localeCompare(a.date)||b.createdAt-a.createdAt)){
    const row=document.createElement('article'); row.className='transaction';
    const icon=document.createElement('div'); icon.className='transaction-icon'; icon.textContent=icons[item.category]||'📌';
    const info=document.createElement('div'); info.className='transaction-info';
    const title=document.createElement('strong'); title.textContent=item.description;
    const meta=document.createElement('span'); meta.textContent=`${item.category} · ${new Intl.DateTimeFormat('ar-EG',{day:'numeric',month:'short'}).format(new Date(`${item.date}T12:00:00`))}`;
    info.append(title,meta);
    const amount=document.createElement('div'); amount.className=`transaction-amount ${item.type}`; amount.textContent=`${item.type==='income'?'+':'−'} ${formatAmount(item.amount)}`;
    const remove=document.createElement('button'); remove.type='button'; remove.className='delete-button'; remove.textContent='×'; remove.setAttribute('aria-label','حذف العملية'); remove.addEventListener('click',()=>{transactions=transactions.filter(entry=>entry.id!==item.id);save();render();});
    row.append(icon,info,amount,remove); list.append(row);
  }
}
document.querySelector('#addButton').addEventListener('click',()=>{form.reset();document.querySelector('#typeInput').value='expense';document.querySelectorAll('.type-option').forEach(button=>button.classList.toggle('selected',button.dataset.type==='expense'));document.querySelector('#dateInput').value=new Date().toISOString().slice(0,10);dialog.showModal();});
document.querySelector('#closeDialog').addEventListener('click',()=>dialog.close());
document.querySelectorAll('.type-option').forEach(button=>button.addEventListener('click',()=>{document.querySelector('#typeInput').value=button.dataset.type;document.querySelectorAll('.type-option').forEach(item=>item.classList.toggle('selected',item===button));}));
form.addEventListener('submit',event=>{event.preventDefault();const amount=Number(document.querySelector('#amountInput').value);if(!Number.isFinite(amount)||amount<=0)return;transactions.push({id:crypto.randomUUID(),type:document.querySelector('#typeInput').value,amount,description:document.querySelector('#descriptionInput').value.trim(),category:document.querySelector('#categoryInput').value,date:document.querySelector('#dateInput').value,createdAt:Date.now()});save();selectedMonth=document.querySelector('#dateInput').value.slice(0,7);monthPicker.value=selectedMonth;render();dialog.close();});
document.querySelector('#monthButton').addEventListener('click',()=>{monthPicker.value=selectedMonth;if(monthPicker.showPicker)monthPicker.showPicker();else monthPicker.click();});monthPicker.addEventListener('change',()=>{if(monthPicker.value){selectedMonth=monthPicker.value;render();}});
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(()=>{});
render();
