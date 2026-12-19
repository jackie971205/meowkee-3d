
const mkRequested=new URLSearchParams(location.search).get('play');
window.mkSlot=mkRequested?'story':'menu';document.documentElement.dataset.mode=window.mkSlot;
