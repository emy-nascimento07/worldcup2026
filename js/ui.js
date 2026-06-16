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

export function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  setTimeout(() => elements.toast.classList.remove("show"), 3000);
}

export function updateTimestamp() {
  const now = new Date();
  document.getElementById("lastUpdate").textContent = `Última atualização: ${now.toLocaleTimeString("pt-BR")}`;
}

export function updateStats(teams, groups, matches, stadiums) {
  document.getElementById("teamsCount").textContent = teams.length || "--";
  document.getElementById("groupsCount").textContent = groups.length || "--";
  document.getElementById("matchesCount").textContent = matches.length || "--";
  document.getElementById("stadiumsCount").textContent = stadiums.length || "--";
}

export function updateHealthStatus(isOnline) {
  if (isOnline) {
    elements.apiStatus.textContent = "● Online";
    elements.apiStatus.classList.replace("offline", "online");
  } else {
    elements.apiStatus.textContent = "● Offline";
    elements.apiStatus.replace("online", "offline");
  }
}

export function toggleGlobalError(show, message = "") {
  if (show) {
    elements.errorMessage.textContent = message;
    elements.errorBox.classList.remove("hidden");
  } else {
    elements.errorBox.classList.add("hidden");
  }
}

export function renderTeams(teams, container = elements.teamsContainer) {
  container.innerHTML = "";
  if (teams.length === 0) {
    container.innerHTML = `<div class="loading-card">Nenhuma seleção encontrada.</div>`;
    return;
  }

  teams.forEach((team) => {
    const card = document.createElement("div");
    card.className = "team-card";
    card.innerHTML = `
      <div class="team-name">${team.name_en || "N/A"}</div>
      <div class="team-group">Grupo ${team.groups || "-"}</div>
    `;
    container.appendChild(card);
  });
}

export function renderGroups(groups) {
  elements.groupsContainer.innerHTML = "";
  groups.forEach((group) => {
    const card = document.createElement("div");
    card.className = "group-card";

    let teamsHTML = "";
    if (group.teams && Array.isArray(group.teams)) {
      group.teams.forEach((team) => {
        teamsHTML += `<tr><td>${team.name_en}</td></tr>`;
      });
    }

    card.innerHTML = `
      <div class="group-title">Grupo ${group.name || group.group || "N/A"}</div>
      <table class="group-table"><tbody>${teamsHTML}</tbody></table>
    `;
    elements.groupsContainer.appendChild(card);
  });
}

export function renderMatches(matches, selectedGroup = "") {
  elements.matchesContainer.innerHTML = "";
  
  let filtered = [...matches];
  if (selectedGroup) {
    filtered = filtered.filter((match) => match.group === selectedGroup);
  }

  if (filtered.length === 0) {
    elements.matchesContainer.innerHTML = `<div class="loading-card">Nenhum jogo para este filtro.</div>`;
    return;
  }

  filtered.forEach((match) => {
    const card = document.createElement("div");
    card.className = "match-card";
    const home = match.home_team || "Time A";
    const away = match.away_team || "Time B";
    const score = match.score || "vs";

    card.innerHTML = `
      <div class="match-header">
        <span>${match.group || "Grupo"}</span>
        <span>${match.date || "-"}</span>
      </div>
      <div class="match-teams">
        <strong>${home}</strong>
        <div class="match-score">${score}</div>
        <strong>${away}</strong>
      </div>
      <div class="match-footer">${match.stadium || "Estádio"}</div>
    `;
    elements.matchesContainer.appendChild(card);
  });
}

export function renderStadiums(stadiums) {
  elements.stadiumsContainer.innerHTML = "";
  stadiums.forEach((stadium) => {
    const card = document.createElement("div");
    card.className = "stadium-card";
    card.innerHTML = `
      <h3>${stadium.name || stadium.name_en || "Estádio"}</h3>
      <p>Cidade: ${stadium.city || "-"}</p>
      <p>País: ${stadium.country || "-"}</p>
      <p>Capacidade: ${stadium.capacity || "-"}</p>
    `;
    elements.stadiumsContainer.appendChild(card);
  });
}