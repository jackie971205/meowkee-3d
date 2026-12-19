if (window.mkSlot!=="menu" && !window.MKLifecycle) {
const panel=document.createElement('div');panel.setAttribute('role','alert');
panel.className='loading130';
panel.innerHTML='<h2>喵記茶餐廳</h2><p>未能載入 3D 餐廳。請將檔案下載到電腦，用支援 WebGL 2 嘅 Chrome 或 Edge 開啟。</p><button type="button">再試一次</button>';
panel.querySelector('button').onclick=()=>location.reload();document.body.append(panel);
}