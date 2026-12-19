const boutonLancer = document.getElementById('boutonLancer');
        const pouleImage = document.getElementById('pouleImage');
        const chickenBananaAudio = document.getElementById('chickenBananaAudio');

        const gifs = [
            "gif-0.gif",
            "gif-1.gif",
            "gif-2.gif",
            "gif-3.gif",
            "gif-4.gif",
            "gif-5.gif"
        ];
        
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
        }
        shuffleArray(gifs);
        
        let currentGifIndex = 0;

        function changeGif() {
            currentGifIndex = (currentGifIndex + 1) % gifs.length;
            pouleImage.src = gifs[currentGifIndex];
        }

        function goFullscreen(element) {
            if (element.requestFullscreen) {
                element.requestFullscreen();
            } else if (element.webkitRequestFullscreen) {
                element.webkitRequestFullscreen();
            } else if (element.msRequestFullscreen) {
                element.msRequestFullscreen();
            }
        }

        boutonLancer.addEventListener('click', function() {
            boutonLancer.style.display = 'none';

            pouleImage.style.display = 'block';
            pouleImage.classList.add('active');

            goFullscreen(document.documentElement);

            chickenBananaAudio.play().catch(e => {
                console.warn("Error.");
                alert("Une erreur est est survenue.");
            });

            pouleImage.src = gifs[currentGifIndex];
            
            const gifInterval = setInterval(changeGif, 5000);
        });

        document.addEventListener('click', function() {
            if (chickenBananaAudio.paused && pouleImage.style.display === 'block') {
                chickenBananaAudio.play().catch(e => {
                    console.info("Try");
                });
            }
        });
