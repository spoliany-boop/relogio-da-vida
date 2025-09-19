// Sua data de nascimento: 02 de abril de 2009
const birthDate = new Date('2009-04-02T00:00:00');

function updateClock() {
    const now = new Date();
    const diff = now - birthDate; // Diferença em milissegundos

    // Converte milissegundos para segundos, minutos, etc.
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    // Cálculos mais precisos para anos e meses
    const birthYear = birthDate.getFullYear();
    const birthMonth = birthDate.getMonth();
    const birthDay = birthDate.getDate();

    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    let years = currentYear - birthYear;
    let months = currentMonth - birthMonth;
    let daysPassed = currentDay - birthDay;

    // Ajusta anos e meses se o aniversário ainda não passou neste ano
    if (months < 0 || (months === 0 && daysPassed < 0)) {
        years--;
        months += 12;
    }

    // Calcula os dias restantes no mês
    if (daysPassed < 0) {
        const lastMonth = new Date(currentYear, currentMonth, 0);
        daysPassed = lastMonth.getDate() - birthDay + currentDay;
        months--;
    }
    
    // Atualiza os elementos no HTML
    document.getElementById('years').textContent = years;
    document.getElementById('months').textContent = months;
    document.getElementById('days').textContent = daysPassed;
    document.getElementById('hours').textContent = hours % 24;
    document.getElementById('minutes').textContent = minutes % 60;
    document.getElementById('seconds').textContent = seconds % 60;
}

// Chama a função a cada segundo
setInterval(updateClock, 1000);

// Chama a função uma vez ao carregar a página para evitar o delay inicial
updateClock();