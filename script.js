const btnAbrir   = document.getElementById("btnAbrir");
const textoMask = document.getElementById("textoMask");
const textoBox  = document.getElementById("textoBox");
const blushBox  = document.getElementById("blushBox");
const blushImg  = document.getElementById("blushImg");
const pincel    = document.getElementById("pincel");
const overlay   = document.getElementById("overlay");
const fundo     = document.getElementById("fundo");
const revelacao = document.getElementById("revelacao");

fundo.classList.add("ofuscado");

btnAbrir.addEventListener("click", iniciarAnimacao);

function iniciarAnimacao(){

    overlay.style.display = "none";
    fundo.classList.remove("ofuscado");
    revelacao.style.display = "block";

    const larguraTexto = textoBox.scrollWidth;
    const alturaTexto  = textoBox.offsetHeight;

    const fator = 1.5;

    blushImg.style.width  = (larguraTexto * fator) + "px";
    blushImg.style.height = (alturaTexto  * fator) + "px";
    blushBox.style.height = (alturaTexto * fator) + "px";

    textoMask.style.width = "0px";
    blushBox.style.width = "0px";

    pincel.style.opacity = 1;

    const textoRect     = textoMask.getBoundingClientRect();
    const revelacaoRect = revelacao.getBoundingClientRect();

    const inicioX = textoRect.left - revelacaoRect.left;

    let pos = 0;
    let t   = 0;

    const velocidade = 1.6;
    const amplitude  = 5;

    /* ✔ AJUSTE VERTICAL DO PINCEL */
    const ajusteVertical = 50;   // aumente/diminua aqui

    const yBase =
        (alturaTexto / 2) -
        (pincel.offsetHeight / 2) -
        ajusteVertical;

    const fim = larguraTexto;

    /* ✔ aproxima a ponta do pincel do fim do texto */
    const compensacao = pincel.offsetWidth * 0.85;

    function animar(){

        pos += velocidade;
        t   += 0.08;

        const y = yBase + Math.sin(t) * amplitude;

        if(pos >= fim){

            textoMask.style.width = larguraTexto + "px";
            blushBox.style.width = (larguraTexto * fator) + "px";

            pincel.style.left = (inicioX + fim - compensacao) + "px";
            pincel.style.top  = yBase + "px";

            return;
        }

        textoMask.style.width = pos + "px";
        blushBox.style.width = (pos * fator) + "px";

        pincel.style.left = (inicioX + pos - compensacao) + "px";
        pincel.style.top  = y + "px";

        requestAnimationFrame(animar);
    }

    animar();
}