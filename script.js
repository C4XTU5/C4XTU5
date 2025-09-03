document.addEventListener('DOMContentLoaded', () => {
    const codeBoxes = document.querySelectorAll('.code-box');
    const unlockBtn = document.getElementById('unlock-btn');
    const heartContainer = document.getElementById('heart-container');
    const messageContainer = document.getElementById('message-container');
    const typedTextElement = document.getElementById('typed-text');
    
    // Aquí puedes cambiar la combinación de 4 dígitos
    const correctCode = '1234'; 

    // Escuchar cambios en las casillas de entrada
    codeBoxes.forEach(box => {
        box.addEventListener('input', () => {
            const enteredCode = Array.from(codeBoxes).map(b => b.value).join('');
            if (enteredCode.length === 4) {
                if (enteredCode === correctCode) {
                    unlockBtn.style.display = 'block';
                } else {
                    unlockBtn.style.display = 'none';
                }
            } else {
                unlockBtn.style.display = 'none';
            }
        });
    });

    // Manejar el clic en el botón
    unlockBtn.addEventListener('click', () => {
        heartContainer.style.display = 'none';
        messageContainer.style.display = 'block';
        typeWriter();
    });

    // Función del efecto de máquina de escribir
    function typeWriter() {
        const text = "Querida amada mía Diana, la mujer mas hermosa que han podido ver mis insignificantes ojos, eres la mujer que en mi vida a dejado una huella en mi vida, siendo la mujer que nunca soñé pero que siempre necesite agradezco tu presencia en mi vida, en tan poco tiempo le haz dado una vuelta a mi vida, contigo soy mas feliz pero lo que mas amo de cuando estoy contigo, son los momentos y memorias que creamos. Sinceramente siento que no sabia que era el amor hasta que te conocí, amar es la segunda cosa mas hermoso que puede existir en el mundo, después de tus ojos, que tan solo el hecho de verlos me hace sentir cosquillas en la cara de tanto amor que siento por ti, esta carta la escribo por ti y por todo lo que te mereces. Te amo y el hecho de que sigas conmigo me demuestra que tu también me amas, cuando te conocí recuerdo que solo al escuchar tu voz... solo con escuchar ese \"hola\" ya te habías quedado grabada en mi mente, aunque no lo creas, pero tu voz es uno de los sonidos mas hermosos y me llena de amor cada que lo escucho, tus ojos son otra de las cosas que me hacen sentir mariposas solo de mirarlos y son de esas cosas que tan solo de verlos sabes que quieres que sean parte de ti de cualquier forma posible, siempre quiero verlos y quiero que hasta mis hijos los tengan, otra de las cosas que amo de ti es el \"Sabes\", se que siempre lo digo pero no me canso de escucharlo de verdad te lo digo, tan solo de oír ese \"sabes\" me derrito y para culminar tu sonrisa, esos hoyuelos que se te hacen a los lados, tu lunar hecho solo para ti que te hace única, tu labio de arriba que desaparece cuando sonríes te hace ver perfecta mas de lo que eres, para mi y para siempre será la mujer perfecta para mi. Te amo demasiado Diana Sofia y esto lo hago por ti y por el amor que siento por ti, ya que por ti soy una mejor persona y el amor que siento es el amas real que nunca e podido dar. te amo";
        let i = 0;
        
        function typing() {
            if (i < text.length) {
                typedTextElement.textContent += text.charAt(i);
                i++;
                setTimeout(typing, 20); // Velocidad del efecto (milisegundos)
            } else {
                typedTextElement.style.borderRight = 'none'; // Oculta el cursor al terminar
            }
        }
        typing();
    }
});