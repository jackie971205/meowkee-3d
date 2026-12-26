if (window.mkSlot!=="menu" && !window.MKLifecycle) {
 const panel=document.createElement('div');
 panel.setAttribute('role','alert');panel.className='loading130';
 panel.innerHTML='<button type="button" aria-label="返回主畫面">‹ 返回主畫面</button><h2>未能載入 3D 餐廳</h2><p>請用支援 WebGL 2 嘅瀏覽器開啟。若果喺 App 內開啟，可以用 Safari 或 Chrome 再試。</p><button type="button">再試一次</button>';
 const [back,retry]=panel.querySelectorAll('button');
 back.onclick=()=>location.replace('?v=0640');
 retry.onclick=()=>location.reload();
 document.body.append(panel);
}
