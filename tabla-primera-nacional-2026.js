// tabla-primera-nacional-2026.js
// Usa tu API Key de API-FOOTBALL

const API_KEY = "d49bf5fa00709bfe5304b578d6f8e187";
const LEAGUE_ID = 63;       // Primera Nacional
const SEASON = 2026;
const STANDINGS_URL = `https://v3.football.api-sports.io/standings?league=${LEAGUE_ID}&season=${SEASON}`;

async function cargarTablaPrimeraNacional2026(containerId) {
    const contenedor = document.getElementById(containerId);
    if (!contenedor) return;

    contenedor.innerHTML = "<p>Cargando tabla...</p>";

    try {
        const res = await fetch(STANDINGS_URL, {
            headers: { "x-apisports-key": API_KEY }
        });

        const data = await res.json();
        const tabla = data?.response?.[0]?.league?.standings?.[0];

        if (!tabla) {
            contenedor.innerHTML = "<p>No se pudo cargar la tabla.</p>";
            return;
        }

        let html = `
        <table style="width:100%; border-collapse:collapse; font-family:Arial;">
            <thead style="background:#002E6D; color:white;">
                <tr>
                    <th style="padding:8px;">Pos</th>
                    <th style="padding:8px;">Equipo</th>
                    <th style="padding:8px;">Pts</th>
                    <th style="padding:8px;">PJ</th>
                    <th style="padding:8px;">PG</th>
                    <th style="padding:8px;">PE</th>
                    <th style="padding:8px;">PP</th>
                    <th style="padding:8px;">GF</th>
                    <th style="padding:8px;">GC</th>
                </tr>
            </thead>
            <tbody>
        `;

        tabla.forEach(equipo => {
            html += `
            <tr style="border-bottom:1px solid #ccc;">
                <td style="padding:6px; text-align:center;">${equipo.rank}</td>
                <td style="padding:6px;">
                    <img src="${equipo.team.logo}" style="width:20px; vertical-align:middle; margin-right:5px;">
                    ${equipo.team.name}
                </td>
                <td style="padding:6px; text-align:center;">${equipo.points}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.played}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.win}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.draw}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.lose}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.goals.for}</td>
                <td style="padding:6px; text-align:center;">${equipo.all.goals.against}</td>
            </tr>`;
        });

        html += "</tbody></table>";
        contenedor.innerHTML = html;

    } catch (err) {
        contenedor.innerHTML = "<p>Error al obtener datos.</p>";
    }
}
