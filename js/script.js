// ======================================
// CONFIG
// ======================================

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMzE0ZTljNWE5YjM0NGQyYmE5OGE0NiIsImlhdCI6MTc4MTYxNjI5MSwiZXhwIjoxNzg4ODczODkxfQ.f9WI7VmOjEMRwR7ka3rYBvdslvvDrrjSSqXiDJzDrXQ";

const API_BASE = "https://worldcup26.ir";

// ======================================
// STATE
// ======================================

let teams = [];
let groups = [];
let matches = [];
let stadiums = [];

let autoRefresh;

// ======================================
// ELEMENTS
// ======================================

const teamsContainer = document.getElementById("teamsContainer");

const groupsContainer = document.getElementById("groupsContainer");

const matchesContainer = document.getElementById("matchesContainer");

const stadiumsContainer = document.getElementById("stadiumsContainer");

const searchInput = document.getElementById("teamSearch");

const searchResults = document.getElementById("searchResults");

const groupFilter = document.getElementById("groupFilter");

const apiStatus = document.getElementById("apiStatus");

const toast = document.getElementById("toast");

const errorBox = document.getElementById("errorBox");

const errorMessage = document.getElementById("errorMessage");

// ======================================
// HELPERS
// ======================================

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

function updateTimestamp() {
  const now = new Date();

  document.getElementById("lastUpdate").textContent =
    `Última atualização: ${now.toLocaleTimeString("pt-BR")}`;
}

function showError(message) {
  errorMessage.textContent = message;

  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.classList.add("hidden");
}

function scrollToDashboard() {
  document.getElementById("dashboard").scrollIntoView({
    behavior: "smooth",
  });
}

function scrollToMatches() {
  document.getElementById("matchesSection").scrollIntoView({
    behavior: "smooth",
  });
}

// ======================================
// API
// ======================================

async function request(endpoint) {
  const controller = new AbortController();

  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (response.status === 401) {
      throw new Error("Token inválido ou expirado.");
    }

    if (response.status === 429) {
      throw new Error("Limite de requisições atingido.");
    }

    if (response.status >= 500) {
      throw new Error("Servidor indisponível.");
    }

    if (!response.ok) {
      throw new Error("Erro ao consultar API.");
    }

    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Tempo limite excedido.");
    }

    throw error;
  }
}

// ======================================
// HEALTH CHECK
// ======================================

async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`);

    if (!response.ok) throw new Error();

    apiStatus.textContent = "● Online";

    apiStatus.classList.remove("offline");

    apiStatus.classList.add("online");
  } catch {
    apiStatus.textContent = "● Offline";

    apiStatus.classList.remove("online");

    apiStatus.classList.add("offline");
  }
}

// ======================================
// LOAD DATA
// ======================================

async function loadData() {
  try {
    hideError();

    const [teamsData, groupsData, matchesData, stadiumsData] =
      await Promise.all([
        request("/get/teams"),
        request("/get/groups"),
        request("/get/games"),
        request("/get/stadiums"),
      ]);

    teams = teamsData;
    groups = groupsData;
    matches = matchesData;
    stadiums = stadiumsData;

    updateStats();

    renderTeams();
    renderGroups();
    renderMatches();
    renderStadiums();

    updateTimestamp();

    showToast("Dados atualizados");
  } catch (error) {
    console.error(error);

    showError(error.message);

    showToast("Erro ao carregar dados");
  }
}

// ======================================
// STATS
// ======================================

function updateStats() {
  document.getElementById("teamsCount").textContent = teams.length || "--";

  document.getElementById("groupsCount").textContent = groups.length || "--";

  document.getElementById("matchesCount").textContent = matches.length || "--";

  document.getElementById("stadiumsCount").textContent =
    stadiums.length || "--";
}

// ======================================
// TEAMS
// ======================================

function renderTeams() {
  teamsContainer.innerHTML = "";

  teams.forEach((team) => {
    const card = document.createElement("div");

    card.className = "team-card";

    card.innerHTML = `
      <div class="team-name">
        ${team.name_en || "N/A"}
      </div>

      <div class="team-group">
        Grupo ${team.groups || "-"}
      </div>
    `;

    teamsContainer.appendChild(card);
  });
}

// ======================================
// GROUPS
// ======================================

function renderGroups() {
  groupsContainer.innerHTML = "";

  groups.forEach((group) => {
    const card = document.createElement("div");

    card.className = "group-card";

    let teamsHTML = "";

    if (group.teams && Array.isArray(group.teams)) {
      group.teams.forEach((team) => {
        teamsHTML += `
            <tr>
              <td>
                ${team.name_en}
              </td>
            </tr>
          `;
      });
    }

    card.innerHTML = `
      <div class="group-title">
        Grupo ${group.group || group.name || ""}
      </div>

      <table class="group-table">
        <tbody>
          ${teamsHTML}
        </tbody>
      </table>
    `;

    groupsContainer.appendChild(card);
  });
}

// ======================================
// MATCHES
// ======================================

function renderMatches() {
  matchesContainer.innerHTML = "";

  let filtered = [...matches];

  const selectedGroup = groupFilter.value;

  if (selectedGroup) {
    filtered = filtered.filter((match) => match.group === selectedGroup);
  }

  filtered.forEach((match) => {
    const card = document.createElement("div");

    card.className = "match-card";

    const home = match.home_team || match.homeTeam || "Time A";

    const away = match.away_team || match.awayTeam || "Time B";

    const score = match.score || "vs";

    card.innerHTML = `
      <div class="match-header">
        <span>
          ${match.group || "Grupo"}
        </span>

        <span>
          ${match.date || "-"}
        </span>
      </div>

      <div class="match-teams">
        <strong>${home}</strong>

        <div class="match-score">
          ${score}
        </div>

        <strong>${away}</strong>
      </div>

      <div class="match-footer">
        ${match.stadium || "Estádio"}
      </div>
    `;

    matchesContainer.appendChild(card);
  });
}

// ======================================
// STADIUMS
// ======================================

function renderStadiums() {
  stadiumsContainer.innerHTML = "";

  stadiums.forEach((stadium) => {
    const card = document.createElement("div");

    card.className = "stadium-card";

    card.innerHTML = `
        <h3>
          ${stadium.name || stadium.name_en || "Estádio"}
        </h3>

        <p>
          Cidade:
          ${stadium.city || "-"}
        </p>

        <p>
          País:
          ${stadium.country || "-"}
        </p>

        <p>
          Capacidade:
          ${stadium.capacity || "-"}
        </p>
      `;

    stadiumsContainer.appendChild(card);
  });
}

// ======================================
// SEARCH
// ======================================

function searchTeams() {
  const term = searchInput.value.trim().toLowerCase();

  searchResults.innerHTML = "";

  if (!term) return;

  const filtered = teams.filter((team) =>
    (team.name_en || "").toLowerCase().includes(term),
  );

  filtered.forEach((team) => {
    const card = document.createElement("div");

    card.className = "team-card";

    card.innerHTML = `
      <div class="team-name">
        ${team.name_en}
      </div>

      <div class="team-group">
        Grupo
        ${team.groups}
      </div>
    `;

    searchResults.appendChild(card);
  });
}

// ======================================
// EVENTS
// ======================================

searchInput.addEventListener("input", searchTeams);

groupFilter.addEventListener("change", renderMatches);

document.getElementById("refreshBtn").addEventListener("click", loadData);

// ======================================
// AUTO REFRESH
// ======================================

function startAutoRefresh() {
  clearInterval(autoRefresh);

  autoRefresh = setInterval(() => {
    loadData();
  }, 30000);
}

// ======================================
// INIT
// ======================================

async function init() {
  await checkHealth();

  await loadData();

  startAutoRefresh();
}

init();
