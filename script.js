// Reky Logic
const scenarios = [
    {
        title: "Q1 Tunnel Prestatiebeoordeling",
        summary: "Subject poogde een 5-minuten tunnel run. Resulteerde in 10 valpartijen en 1 significant hygiëne-incident. Efficiëntie is op een historisch dieptepunt.",
        tunnelTime: 5,
        falls: [2, 4, 1, 3, 0], // Falls per minute
        soilEvents: 1,
        yLabel: "Vallen / Minuut",
        stamp: "GEFAALD",
        icons: {
            tunnel: "🚇",
            pants: "💩",
            falls: "🤕"
        }
    },
    {
        title: "Graffiti Output vs. Zwaartekracht Input",
        summary: "Visuele correlatie tussen poging tot schilderen en directe gravitationele aantrekking. Subject is 90% horizontaal.",
        tunnelTime: 12,
        falls: [1, 2, 5, 8, 3], // Falls per minute
        soilEvents: 0,
        yLabel: "Zwaartekracht Intensiteit",
        stamp: "BODEMONDERZOEK",
        icons: {
            tunnel: "⏱️",
            pants: "🩲",
            falls: "📉"
        }
    },
    {
        title: "Broek/Bodem Ratio Analyse",
        summary: "Kritieke mislukking in textiele insluiting. Het 'poep' incident vond plaats in minuut 3, correlerend met een scherpe daling in zelfvertrouwen.",
        tunnelTime: 5,
        falls: [0, 1, 10, 0, 0], // High spike at the event
        soilEvents: 2,
        yLabel: "Paniek Niveau",
        stamp: "CODE BRUIN",
        icons: {
            tunnel: "🏃",
            pants: "☢️",
            falls: "🚑"
        }
    }
];

let chartInstance = null;

function initChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');

    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Min 1', 'Min 2', 'Min 3', 'Min 4', 'Min 5'],
            datasets: [{
                label: 'Operationele Incidenten',
                data: [2, 4, 1, 3, 0],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

function updateDashboard(scenario) {
    // Update Text
    document.getElementById('displayTitle').innerText = scenario.title;
    document.getElementById('reportTitle').value = scenario.title;
    document.getElementById('executiveSummary').innerText = scenario.summary;

    // Update Stamp
    const stampEl = document.getElementById('stampContainer');
    if (stampEl) {
        stampEl.innerText = scenario.stamp || "VERTROUWELIJK";
        // Random rotation for stamp authenticity
        stampEl.style.transform = `rotate(${Math.floor(Math.random() * 20 - 10)}deg)`;
    }

    // Update Stats
    const icons = scenario.icons || { tunnel: "", pants: "", falls: "" };

    document.getElementById('tunnelTime').innerText = `${icons.tunnel} ${scenario.tunnelTime}`;

    // Calculate total falls
    const totalFalls = scenario.falls.reduce((a, b) => a + b, 0);
    document.getElementById('bikeFalls').innerText = `${icons.falls} ${totalFalls}`;

    document.getElementById('pantsSoiled').innerText = `${icons.pants} ${scenario.soilEvents}`;

    // Update Chart
    chartInstance.data.datasets[0].data = scenario.falls;
    chartInstance.data.datasets[0].label = scenario.yLabel;
    chartInstance.update();
}

function randomize() {
    const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    // Add some random variance
    const variance = () => Math.floor(Math.random() * 3);
    const newData = randomScenario.falls.map(v => Math.max(0, v + variance() - 1));

    const finalScenario = {
        ...randomScenario,
        tunnelTime: 5 + variance(),
        falls: newData,
        soilEvents: randomScenario.soilEvents > 0 ? 1 : (Math.random() > 0.8 ? 1 : 0),
        icons: randomScenario.icons,
        stamp: randomScenario.stamp
    };

    updateDashboard(finalScenario);
}

// Export Function
async function exportToJpg() {
    const element = document.getElementById('infographic');
    const btn = document.getElementById('exportBtn');

    btn.innerHTML = 'Genereren...';
    btn.disabled = true;

    try {
        const canvas = await html2canvas(element, {
            scale: 2, // Retinas resolution
            useCORS: true,
            backgroundColor: '#ffffff'
        });

        const link = document.createElement('a');
        link.download = `reky-rapport-${Date.now()}.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
    } catch (err) {
        console.error("Export failed:", err);
        alert("Export mislukt. Check console.");
    } finally {
        btn.innerHTML = 'Exporteer naar JPG';
        btn.disabled = false;
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initChart();

    document.getElementById('randomizeBtn').addEventListener('click', randomize);
    document.getElementById('exportBtn').addEventListener('click', exportToJpg);

    document.getElementById('reportTitle').addEventListener('input', (e) => {
        document.getElementById('displayTitle').innerText = e.target.value;
    });

    // Initial load
    randomize();

    // Upload Handler
    document.getElementById('uploadInput').addEventListener('change', function (e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (event) {
            // Hide Chart, Show Loading
            document.getElementById('performanceChart').style.display = 'none';
            const imgEl = document.getElementById('uploadedImage');
            imgEl.src = event.target.result;
            imgEl.style.display = 'block';

            const loadingBar = document.getElementById('loadingBar');
            const loadingProgress = document.getElementById('loadingProgress');
            loadingBar.style.display = 'block';
            loadingProgress.style.width = '0%';

            // cleanup stamps
            document.getElementById('stampContainer').innerText = '';

            // Fake Analysis
            let progress = 0;
            const interval = setInterval(() => {
                progress += 10;
                loadingProgress.style.width = `${progress}%`;

                if (progress >= 100) {
                    clearInterval(interval);
                    loadingBar.style.display = 'none';
                    finalizeUploadAnalysis();
                }
            }, 150);
        };
        reader.readAsDataURL(file);
    });
});

function finalizeUploadAnalysis() {
    const judgments = [
        {
            title: "Analyse: Te Weinig Modder",
            summary: "Het algoritme detecteert een steriele omgeving. Waar is de straatwaarde? Advies: Gooi er een fiets tegenaan.",
            stamp: "SAAI",
            icons: { tunnel: "🥱", pants: "✨", falls: "0️⃣" }
        },
        {
            title: "Analyse: Twijfelachtige Ondergrond",
            summary: "De textuur van de vloer suggereert een hoog risico op uitglijden. Reky zou hier 100% zeker vallen.",
            stamp: "GLAD IJS",
            icons: { tunnel: "⛸️", pants: "🚨", falls: "🤕" }
        },
        {
            title: "Analyse: Graffiti Potentieel",
            summary: "Mooie muur. Jammer als iemand er... een snelle tag op zou zetten en wegrennen.",
            stamp: "VANDAAL",
            icons: { tunnel: "🎨", pants: "🏃", falls: "🚓" }
        }
    ];

    const randomJudgment = judgments[Math.floor(Math.random() * judgments.length)];

    document.getElementById('displayTitle').innerText = randomJudgment.title;
    document.getElementById('reportTitle').value = randomJudgment.title;
    document.getElementById('executiveSummary').innerText = randomJudgment.summary;

    // Overwrite stats with nonsense
    document.getElementById('tunnelTime').innerText = `${randomJudgment.icons.tunnel} N/A`;
    document.getElementById('bikeFalls').innerText = `${randomJudgment.icons.falls} HOOG`;
    document.getElementById('pantsSoiled').innerText = `${randomJudgment.icons.pants} ?`;

    const stampEl = document.getElementById('stampContainer');
    stampEl.innerText = randomJudgment.stamp;
    stampEl.style.transform = `rotate(${Math.floor(Math.random() * 20 - 10)}deg)`;
}
