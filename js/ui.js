// Capturas de Elementos do DOM
const elements = {
  teamsContainer: document.getElementById("teamsContainer"),
  groupsContainer: document.getElementById("groupsContainer"),
  matchesContainer: document.getElementById("matchesContainer"),
  stadiumsContainer: document.getElementById("stadiumsContainer"),
  searchResults: document.getElementById("searchResults"),
  apiStatus: document.getElementById("apiStatus"),
  toast: document.getElementById("toast"),
  errorBox: document.getElementById("errorBox"),
  errorMessage: document.getElementById("errorMessage")
};

// ==========================================
// CACHE INTERNO DE SEGURANÇA
// ==========================================
let cachedTeams = [];
let cachedStadiums = [];

// ==========================================
// GERADOR DE IMAGENS DE BANDEIRAS REAIS (FlagCDN)
// ==========================================
function getFlagImgTag(countryName) {
  if (!countryName) return "";
  const name = countryName.toLowerCase().trim();
  
  // Mapeamento completo e atualizado com base na image_eab1c0.png
  const isoCodes = {
    "argentina": "ar", "australia": "au", "belgium": "be", "brazil": "br",
    "cameroon": "cm", "canada": "ca", "costa rica": "cr", "croatia": "hr",
    "denmark": "dk", "ecuador": "ec", "england": "gb-eng", "france": "fr",
    "germany": "de", "ghana": "gh", "iran": "ir", "japan": "jp",
    "mexico": "mx", "morocco": "ma", "netherlands": "nl", "poland": "pl",
    "portugal": "pt", "qatar": "qa", "saudi arabia": "sa", "senegal": "sn",
    "serbia": "rs", "south korea": "kr", "spain": "es", "switzerland": "ch",
    "tunisia": "tn", "united states": "us", "usa": "us", "uruguay": "uy",
    "wales": "gb-wls", "italy": "it", "colombia": "co", "peru": "pe",
    "chile": "cl", "turkey": "tr", "ukraine": "ua", "scotland": "gb-sct",
    "sweden": "se", "austria": "at", "egypt": "eg", "nigeria": "ng",
    "algeria": "dz", "jamaica": "jm", "panama": "pa", "honduras": "hn",
    "new zealand": "nz", "paraguay": "py", "curaçao": "cw", "curacao": "cw",
    "ivory coast": "ci", "cape verde": "cv", "iraq": "iq", "norway": "no",
    "jordan": "jo",
    
    // ADICIONADOS AGORA (Países da image_eab1c0.png que exibiam a bola)
    "south africa": "za",
    "bosnia and herzegovina": "ba",
    "haiti": "ht",
    "czech republic": "cz",
    "democratic republic of the congo": "cd",
    "dr congo": "cd"
  };
  
  const code = isoCodes[name];
  
  if (code) {
    return `<img src="https://flagcdn.com/w40/${code}.png" alt="${countryName}" style="width: 22px; height: auto; margin-right: 8px; vertical-align: middle; border-radius: 2px; box-shadow: 0 1px 3px rgba(0,0,0,0.2); display: inline-block;">`;
  }
  
  // Se ainda assim aparecer um país novo no banco de dados da API, a bola age como escudo reserva
  return `<span style="margin-right: 8px; vertical-align: middle;">⚽</span>`;
}

// ==========================================
// FUNÇÕES AUXILIARES DE CRUZAMENTO DE DADOS (IDs -> Nomes + Bandeiras)
// ==========================================
function getTeamName(teamRef, teamsList = []) {
  if (!teamRef) return "A definir";
  
  const list = (teamsList && teamsList.length > 0) ? teamsList : cachedTeams;
  let id = typeof teamRef === 'object' ? (teamRef.team_id || teamRef.team || teamRef.id || teamRef._id) : teamRef;
  
  if (id && typeof id === 'object') {
    id = id.id || id._id || id.team_id;
  }
  
  let finalName = "";

  if (teamRef && typeof teamRef === 'object') {
    const name = teamRef.name_en || teamRef.title_en || (teamRef.name && teamRef.name.en);
    if (name && isNaN(name)) finalName = name;
  }

  if (!finalName) {
    const found = list.find(t => String(t.id) === String(id) || String(t._id) === String(id));
    if (found) {
      finalName = found.name_en || found.title_en || (found.name && found.name.en) || found.name || `Time ${id}`;
    }
  }

  if (!finalName) {
    return id ? `Seleção ${id}` : "A definir";
  }

  const flagHtml = getFlagImgTag(finalName);
  return `${flagHtml}<span>${finalName}</span>`;
}

function getStadiumName(stadiumRef, stadiumsList = []) {
  if (!stadiumRef) return "Estádio";

  const list = (stadiumsList && stadiumsList.length > 0) ? stadiumsList : cachedStadiums;
  let id = typeof stadiumRef === 'object' ? (stadiumRef.stadium_id || stadiumRef.stadium || stadiumRef.id || stadiumRef._id) : stadiumRef;

  if (stadiumRef && typeof stadiumRef === 'object') {
    const name = stadiumRef.stadium_name_en || stadiumRef.name_en || (stadiumRef.name && stadiumRef.name.en);
    if (name) return name;
  }

  const found = list.find(s => String(s.id) === String(id) || String(s._id) === String(id));
  if (found) {
    return found.stadium_name_en || found.name_en || (found.name && found.name.en) || found.name || `Estádio ${id}`;
  }

  return "Estádio";
}

// ==========================================
// FEEDBACKS DO SISTEMA
// ==========================================
export function showToast(message) {
  if (!elements.toast) return;
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  setTimeout(() => elements.toast.classList.remove("show"), 3000);
}

export function updateTimestamp() {
  const lastUpdateEl = document.getElementById("lastUpdate");
  if (!lastUpdateEl) return;
  const now = new Date();
  lastUpdateEl.textContent = `Última atualização: ${now.toLocaleTimeString("pt-BR")}`;
}

export function updateStats(teams, groups, matches, stadiums) {
  const tCount = document.getElementById("teamsCount");
  const gCount = document.getElementById("groupsCount");
  const mCount = document.getElementById("matchesCount");
  const sCount = document.getElementById("stadiumsCount");

  if (tCount) tCount.textContent = teams.length || "--";
  if (gCount) gCount.textContent = groups.length || "--";
  if (mCount) mCount.textContent = matches.length || "--";
  if (sCount) sCount.textContent = stadiums.length || "--";
}

export function updateHealthStatus(isOnline) {
  if (!elements.apiStatus) return;
  if (isOnline) {
    elements.apiStatus.textContent = "● Online";
    elements.apiStatus.classList.remove("offline");
    elements.apiStatus.classList.add("online");
  } else {
    elements.apiStatus.textContent = "● Offline";
    elements.apiStatus.classList.remove("online");
    elements.apiStatus.classList.add("offline");
  }
}

export function toggleGlobalError(show, message = "") {
  if (!elements.errorBox || !elements.errorMessage) return;
  if (show) {
    elements.errorMessage.textContent = message;
    elements.errorBox.classList.remove("hidden");
  } else {
    elements.errorBox.classList.add("hidden");
  }
}

// ==========================================
// RENDERIZAÇÃO DE SELEÇÕES
// ==========================================
// ==========================================
// RENDERIZAÇÃO DE SELEÇÕES (COM EVENTO DE CLIQUE)
// ==========================================
// ==========================================
// RENDERIZAÇÃO DE SELEÇÕES
// ==========================================
export function renderTeams(teams, container = elements.teamsContainer) {
  if (teams && teams.length > 0) cachedTeams = teams; 
  if (!container) return;
  container.innerHTML = "";
  if (teams.length === 0) {
    container.innerHTML = `<div class="loading-card">Nenhuma seleção encontrada.</div>`;
    return;
  }

  teams.forEach((team) => {
    const card = document.createElement("div");
    card.className = "team-card";
    
    const nomeTimeWithFlag = getTeamName(team, teams);
    const grupoTime = team.group_name || team.group || team.groups || "-";

    card.innerHTML = `
      <div class="team-name" style="display: flex; align-items: center;">${nomeTimeWithFlag}</div>
      <div class="team-group">Grupo ${grupoTime}</div>
    `;
    container.appendChild(card);
  });
}

// ==========================================
// RENDERIZAÇÃO DE GRUPOS
// ==========================================
export function renderizarGrupos(gruposParaExibir, teamsList = []) {
    if (teamsList && teamsList.length > 0) cachedTeams = teamsList; 
    
    const containerGrupos = elements.groupsContainer; 
    if (!containerGrupos) return;
    containerGrupos.innerHTML = '';

    if (!gruposParaExibir || gruposParaExibir.length === 0) {
        containerGrupos.innerHTML = `<div class="loading-card">Nenhum grupo encontrado.</div>`;
        return;
    }

    gruposParaExibir.forEach(grupo => {
        const cardGrupo = document.createElement('div');
        cardGrupo.className = 'group-card';
        
        const nomeGrupo = grupo.group_name || grupo.name || grupo.title_en || "Grupo";

        let tabelaHTML = `
            <h3 class="group-title">${nomeGrupo}</h3>
            <table class="group-table">
                <thead>
                    <tr>
                        <th>Seleção</th>
                        <th style="text-align: right;">Pts</th>
                    </tr>
                </thead>
                <tbody>
        `;

        let teams = [];
        if (Array.isArray(grupo.teams)) teams = grupo.teams;
        else if (Array.isArray(grupo.standings)) teams = grupo.standings;
        else if (Array.isArray(grupo.details)) teams = grupo.details;
        else if (grupo.teams && typeof grupo.teams === 'object') teams = Object.values(grupo.teams);

        teams.forEach(time => {
            const infoTime = time.team_id || time.team || time.id || time;
            
            const nomeTime = getTeamName(infoTime, teamsList);
            const pontosTime = time.points !== undefined ? time.points : (time.pts !== undefined ? time.pts : 0);

            tabelaHTML += `
                <tr>
                    <td style="display: flex; align-items: center; border: none;">${nomeTime}</td>
                    <td style="text-align: right;">${pontosTime}</td>
                </tr>
            `;
        });

        tabelaHTML += `
                </tbody>
            </table>
        `;

        cardGrupo.innerHTML = tabelaHTML;
        containerGrupos.appendChild(cardGrupo);
    });
}

// ==========================================
// RENDERIZAÇÃO DE PARTIDAS
// ==========================================
export function renderMatches(matches, selectedGroup = "", teamsList = [], stadiumsList = []) {
  if (teamsList && teamsList.length > 0) cachedTeams = teamsList;
  if (stadiumsList && stadiumsList.length > 0) cachedStadiums = stadiumsList;

  if (!elements.matchesContainer) return;
  elements.matchesContainer.innerHTML = "";
  
  let filtered = [...matches];
  if (selectedGroup) {
    filtered = filtered.filter((match) => {
      const grupoMatch = match.group_name || match.group || match.group_id || "";
      return grupoMatch.toLowerCase().includes(selectedGroup.toLowerCase());
    });
  }

  if (filtered.length === 0) {
    elements.matchesContainer.innerHTML = `<div class="loading-card">Nenhum jogo para este filtro.</div>`;
    return;
  }

  filtered.forEach((match) => {
    const card = document.createElement("div");
    card.className = "match-card";
    
    const home = getTeamName(match.home_team || match.home_id || match.home_team_id, teamsList);
    const away = getTeamName(match.away_team || match.away_id || match.away_team_id, teamsList);
    const estadioInfo = getStadiumName(match.stadium || match.stadium_id, stadiumsList);

    let score = "VS";
    if (match.home_score !== undefined && match.away_score !== undefined && match.home_score !== null) {
        score = `${match.home_score} - ${match.away_score}`;
    } else if (match.score) {
        score = match.score;
    }

    const grupoInfo = match.group_name || match.group || (match.group_id ? `Grupo ${match.group_id}` : "Partida");
    const dataJogo = match.date_gregorian || match.date || match.time || "-";

    card.innerHTML = `
      <div class="match-header">
        <span>${grupoInfo}</span>
        <span>${dataJogo}</span>
      </div>
      <div class="match-teams">
        <strong style="display: flex; align-items: center; gap: 2px;">${home}</strong>
        <div class="match-score">${score}</div>
        <strong style="display: flex; align-items: center; gap: 2px;">${away}</strong>
      </div>
      <div class="match-footer">${estadioInfo}</div>
    `;
    elements.matchesContainer.appendChild(card);
  });
}

// ==========================================
// RENDERIZAÇÃO DE ESTÁDIOS (CORRIGIDO DEFINITIVO)
// ==========================================
export function renderStadiums(stadiums) {
    if (stadiums && stadiums.length > 0) cachedStadiums = stadiums;
    const container = elements.stadiumsContainer;
    if (!container) return;
    container.innerHTML = ''; 

    if (!stadiums || !Array.isArray(stadiums)) {
        container.innerHTML = `<div class="loading-card">Não foi possível carregar os estádios.</div>`;
        return; 
    }

    if (stadiums.length === 0) {
        container.innerHTML = `<div class="loading-card">Nenhum estádio encontrado.</div>`;
        return;
    }

    stadiums.forEach(stadium => {
        const card = document.createElement("div");
        card.className = "stadium-card-white";
        
        // Nome do Estádio buscando todas as variações possíveis da API
        const nomeEstadio = stadium.stadium_name_en || 
                            stadium.name_en ||
                            stadium.stadium_name || 
                            stadium.name_fa ||
                            (stadium.name && typeof stadium.name === 'object' ? (stadium.name.en || stadium.name.fa) : stadium.name) || 
                            "Estádio";
                            
        // MAPEAMENTO AGRESSIVO DA CIDADE (Varre todas as chaves em inglês e persa da API)
        const cidade = stadium.city_en || 
                       stadium.city_name_en || 
                       stadium.city_name || 
                       stadium.city || 
                       stadium.venue_city ||
                       stadium.city_fa ||
                       (stadium.city && typeof stadium.city === 'object' ? (stadium.city.en || stadium.city.fa) : "");

        // Nome do País buscando variações da API
        const pais = stadium.country_name_en || stadium.country_name || stadium.country_en || stadium.country || "Sede 2026";
        const capacidade = stadium.capacity || stadium.seats || "-";

        // Se por algum motivo a API omitir a cidade completamente, mostra apenas o País para não quebrar o layout
        const localizacaoExibida = cidade ? `${cidade}, ${pais}` : pais;

        card.innerHTML = `
          <div class="stadium-main-info">
            <h3>${nomeEstadio}</h3>
          </div>
          <div class="stadium-details-grid">
            <div class="detail-item">
              <span class="detail-label">Cidade</span>
              <span class="detail-value">${localizacaoExibida}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Capacidade</span>
              <span class="detail-value">${capacidade}</span>
            </div>
          </div>
        `;
        container.appendChild(card);
    });
}