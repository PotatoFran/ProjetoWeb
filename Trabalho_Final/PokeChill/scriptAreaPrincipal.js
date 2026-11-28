/*MODAIS para as ÁREAS DE CAPTURA */

//Modal da Área de Captura 1
const modalAreaDeCaptura1 = document.getElementById('modalAreaDeCaptura1');
const abrirModalAreaDeCaptura1 = document.getElementById('areaDeCaptura1');
const fecharModalAreaDeCaptura1 = document.getElementById('fecharModalAreaDeCaptura1');

abrirModalAreaDeCaptura1.addEventListener('click', () => {
	modalAreaDeCaptura1.showModal();
})

fecharModalAreaDeCaptura1.addEventListener('click', () => {
	modalAreaDeCaptura1.close()
})


//Modal da Área de Captura 2
const modalAreaDeCaptura2 = document.getElementById('modalAreaDeCaptura2');
const abrirModalAreaDeCaptura2 = document.getElementById('areaDeCaptura2');
const fecharModalAreaDeCaptura2 = document.getElementById('fecharModalAreaDeCaptura2');

abrirModalAreaDeCaptura2.addEventListener('click', () => {
	modalAreaDeCaptura2.showModal();
})

fecharModalAreaDeCaptura2.addEventListener('click', () => {
	modalAreaDeCaptura2.close()
})