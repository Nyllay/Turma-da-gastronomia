// JavaScript Simples para Interatividade
        function mostrarMensagem() {
            alert("Obrigado pelo interesse! Entre em contato via WhatsApp para reservas da turma.");
        }

        // Efeito de rolagem suave nos links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
    let currentSlide = 0;
    const slider = document.getElementById('slider');
    const totalSlides = 3; // Quantidade de imagens que você colocou

    function proximoSlide() {
        currentSlide++;
        
        if (currentSlide >= totalSlides) {
            currentSlide = 0; // Volta para a primeira
        }
        
        // Move o slider para a esquerda
        const offset = currentSlide * -100;
        slider.style.transform = `translateX(${offset}%)`;
    }

    // Muda a imagem a cada 15 segundos (15000ms)
    setInterval(proximoSlide, 1000);
