let iniciado = false;
let lluviaCorazones;

function crearEstrellas()
 {
    for (let i = 0; i < 40; i++) 
        {
        let star = document.createElement("div");
        star.classList.add("star");
        star.style.left = Math.random() * 100 + "vw";
        document.body.appendChild(star);

        setTimeout(() => star.remove(), 4000);
    }
}

// 💗 corazones
function iniciarCorazones()
 {
    lluviaCorazones = setInterval(() => 
        {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "💗";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 10 + 15) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }, 150);
}

function detenerCorazones()
 {
    clearInterval(lluviaCorazones);
}


function escribirTexto(elemento, texto, velocidad, callback) 

{
    let parrafos = texto.split("\n\n");
    elemento.innerHTML = "";
    let index = 0;

    function escribirParrafo() 
    {
        if (index >= parrafos.length) {
            if (callback) callback();
            return;
        }

        let p = document.createElement("p");
        elemento.appendChild(p);

        let contenido = parrafos[index];
        let i = 0;

        function escribirLetra() 
        {
            if (i < contenido.length)
                 {
                p.innerHTML += contenido.charAt(i);

                if (p.innerHTML.includes("constelación"))
                     {
                    crearEstrellas();
                }

                p.innerHTML = p.innerHTML.replace(
                    /Te amo/g,
                    '<span class="glow">Te amo</span>'
                );

                i++;
                setTimeout(escribirLetra, velocidad);
            }
             else 
                {
                index++;
                setTimeout(escribirParrafo, 1200);
            }
        }

        escribirLetra();
    }

    escribirParrafo();
}

function mostrarFinal() 
{
    let finalScreen = document.getElementById("finalScreen");
    let finalTexto = document.getElementById("finalTexto");

    let mensajeFinal = `Amor… I feel it coming 💫

Te amo, mi cielo. Eres perfecta en todo sentido, y tus ojos… fuaaa, ni palabras, yo me pierdo en ellos y me tienen completamente enamorado.

No sabes lo afortunado que soy de tenerte en mi vida.

Con todo mi amor,
Alim

Hasta la próxima 💕❤️`;

    finalScreen.classList.add("show");

    iniciarCorazones();

    setTimeout(() =>
 {
        escribirTexto(finalTexto, mensajeFinal, 40, () =>
            
        {
            setTimeout(detenerCorazones, 3000);
        });
    }, 2000);
}


function iniciarExperiencia() 
{
    if (iniciado) return;
    iniciado = true;

    let textoElemento = document.getElementById("texto");
    let titulo = document.getElementById("mensaje");

    let musica1 = document.getElementById("musica1");
    let musica2 = document.getElementById("musica2");

    let mensaje1 = `Mei… son tantas las cosas que te he dicho desde el día que te conocí, que a veces me pregunto..... qué más puedo decirte de ti.. que aun no sepas. Y a pesar de todo de eso, siempre encuentro algo nuevo que decirte y descubro nuevos sentimientos por ti.

Hay noches en las que me quedo pensando en ti, y en lo afortunado que soy.... Mei y hoy, después de volver a ver tus ojos despues de tanto tiempo, entendí que todavía puedo enamorarme más de ti. Si antes ya lo estaba, ahora lo estoy mucho más.

Tus ojos me cautivan… son los más hermosos que he visto. En ellos hay una constelación de estrellas, un destello de luz en la oscuridad infinita del universo. Son la calma en la tormenta… tus ojos son esa paz que incluso la guerra teme. 

Son el refugio donde mi alma encuentra consuelo, el faro que guía mi corazón perdido. En ellos veo un mundo de amor, sueños y esperanza, y me pierdo en su profundidad infinita.

Mei, amor… te amo.
Y sinceramente, no sé qué hice para merecerte, pero agradezco cada día que estés en mi vida. Gracias por dejarme estar en la tuya.

Eres lo mejor que tengo. Te amo demasiado. 💖`;


    musica1.volume = 0.05;
    musica1.play();

    let fadeIn1 = setInterval(() => 
        {
        if (musica1.volume < 0.5) 
            
            {
            musica1.volume += 0.01;
        } 
        else
 {
            clearInterval(fadeIn1);
        }
    }, 300);

    titulo.innerText = "Para ti… mi cielo 💖";

   
    escribirTexto(textoElemento, mensaje1, 45, () =>
         {

        titulo.innerText = "✨ Quédate un momento más… ✨";

    
        setTimeout(() => 
            {

            let fadeOut1 = setInterval(() =>
                 {
                if (musica1.volume > 0.05) 
                    {
                    musica1.volume -= 0.01;
                }
                
                else 
                    
                    {
                    clearInterval(fadeOut1);
                    musica1.pause();

                    
                    musica2.volume = 0.05;
                    musica2.play();

                    let fadeIn2 = setInterval(() => 
                        {
                        if (musica2.volume < 1) 
                            {
                            musica2.volume += 0.02;
                        } 
                        else
                             
                            {
                            clearInterval(fadeIn2);
                        }
                    }, 300);

                    
                    setTimeout(() => 
                        {
                        mostrarFinal();
                    }, 3000);
                }
            }, 200);

        }, 18000); 

    });
}