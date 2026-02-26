document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Reloj de Uptime para Joaquín Salazar
    const uptimeEl = document.getElementById('uptime');
    if(uptimeEl) {
        const birthDate = new Date(2000, 1, 26); // 26 de febrero de 2000
        setInterval(() => {
            const now = new Date();
            const diff = now - birthDate;
            const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
            const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const secs = Math.floor((diff % (1000 * 60)) / 1000);
            uptimeEl.innerHTML = `${years}A · ${days}D · ${hours}H · ${mins}M · ${secs}S`;
        }, 1000);
    }

    // 2. Gráfico de Rendimiento (Línea)
    const ctxLine = document.getElementById('mainChart');
    if(ctxLine) {
        new Chart(ctxLine.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['2000', '2010', '2018', '2024', '2026'],
                datasets: [{
                    label: 'Eficiencia %',
                    data: [19.24, 40, 65, 90, 100],
                    borderColor: '#800000',
                    backgroundColor: 'rgba(128, 0, 0, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            }
        });
    }

    // 3. Gráfico de Atributos (Dona) - ACTUALIZADO PARA GRUPO ALESSE
    const ctxPie = document.getElementById('pieChart');
    if(ctxPie) {
        new Chart(ctxPie.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Ingeniería', 'Garra Crema', 'Familia', 'Grupo Alesse'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: ['#800000', '#F5F5DC', '#D4AF37', '#1a1a1a'],
                    borderWidth: 1
                }]
            },
            options: { 
                plugins: { 
                    legend: { position: 'bottom' } 
                } 
            }
        });
    }

    // 4. Botón de Celebración
    const btn = document.getElementById('btn-celebrate');
    if(btn) {
        btn.addEventListener('click', () => {
            confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 }, colors: ['#800000', '#F5F5DC', '#D4AF37'] });
            btn.innerHTML = "¡Y DALE U, JOAQUÍN!";
        });
    }
});