// Basic interactions: open in new tab or embed in modal
document.addEventListener('DOMContentLoaded', function(){
  const openBtns = document.querySelectorAll('.open-site');
  openBtns.forEach(b=> b.addEventListener('click', e=>{
    const url = e.currentTarget.dataset.url;
    window.open(url, '_blank', 'noopener');
  }));

  const embedBtns = document.querySelectorAll('.embed-site');
  const modal = document.getElementById('iframeModal');
  const iframeContainer = document.getElementById('iframeContainer');
  const closeModal = document.getElementById('closeModal');

  embedBtns.forEach(b=> b.addEventListener('click', async e=>{
    const url = e.currentTarget.dataset.url;
    // create iframe and add to modal
    iframeContainer.innerHTML = '';
    const ifr = document.createElement('iframe');
    ifr.src = url;
    iframeContainer.appendChild(ifr);
    modal.hidden = false;

    // if site blocks framing, show message after short timeout
    setTimeout(()=> {
      try {
        const doc = ifr.contentDocument || ifr.contentWindow.document;
        // if we can access, fine. otherwise likely blocked.
        if(!doc || doc.documentElement.innerHTML.length < 20){
          // probably blocked; show note (user will see fallback)
        }
      } catch(err){
        // cross-origin or blocked
        const note = document.createElement('div');
        note.style.padding='10px';
        note.style.color='#b91c1c';
        note.innerHTML = 'توجه: این سایت اجازهٔ نمایش در پنجرهٔ داخلی را نمی‌دهد. از دکمهٔ "باز کردن سایت رسمی" استفاده کنید.';
        iframeContainer.appendChild(note);
      }
    },1200);
  }));

  closeModal.addEventListener('click', ()=> {
    modal.hidden = true;
    iframeContainer.innerHTML = '';
  });

  // Ranking compute
  document.getElementById('compute').addEventListener('click', ()=> {
    // gather inputs
    const cityBlocks = document.querySelectorAll('.city-input');
    const wAvg = parseFloat(document.getElementById('w-avg').value) || 0;
    const wCount = parseFloat(document.getElementById('w-count').value) || 0;
    const wSev = parseFloat(document.getElementById('w-sev').value) || 0;

    let rows = [];
    cityBlocks.forEach(cb=>{
      const name = cb.querySelector('h4').innerText;
      const avg = parseFloat(cb.querySelector('.avg').value) || 0;
      const count = parseFloat(cb.querySelector('.count').value) || 0;
      const sev = parseFloat(cb.querySelector('.severe').value) || 0;
      rows.push({name,avg,count,sev});
    });

    // normalize each metric to 0-1
    const maxAvg = Math.max(...rows.map(r=>r.avg),1);
    const maxCount = Math.max(...rows.map(r=>r.count),1);
    const maxSev = Math.max(...rows.map(r=>r.sev),1);

    rows = rows.map(r=>{
      const nAvg = r.avg / maxAvg;
      const nCount = r.count / maxCount;
      const nSev = r.sev / maxSev;
      const score = (nAvg * wAvg) + (nCount * wCount) + (nSev * wSev);
      return {...r, nAvg, nCount, nSev, score};
    });

    rows.sort((a,b)=>b.score - a.score);

    const results = document.getElementById('results');
    results.innerHTML = '<strong>نتایج:</strong><ol>' + rows.map(r=>{
      return `<li><strong>${r.name}</strong> — امتیاز: ${r.score.toFixed(3)} 
        <div class="small">میانگین:${r.avg}, تعداد:${r.count}, درصد سنگین:${r.sev}</div></li>`;
    }).join('') + '</ol>';
  });
});
