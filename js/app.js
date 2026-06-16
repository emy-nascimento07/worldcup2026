import { apiRequest } from './api.js';
import * as ui from './ui.js';

// Estado Centralizado da Aplicação
let state = {
  teams: [],
  groups: [],
  matches: [],
  stadiums: [],
  autoRefreshInterval: null
};

// Gerenciador Inteligente de Requisições Individuais (Evita travamentos totais do Dashboard)
async function loadDashboardData() {
  ui.toggleGlobalError(false);
  let erroOcorreu = false;
  let erroMensagem = "";

  // 1. Busca Seleções
  try {
    state.teams = await apiRequest("/get/teams");
    ui.renderTeams(state.teams);
  } catch (err) {
    erroOcorreu = true;
    erroMensagem = err.message;
  }

  // 2. Busca Grupos
  try {
    state.groups = await apiRequest("/get/groups");
    ui.renderGroups(state.groups);
  } catch (err) {
    erroOcorreu = true;
    erroMensagem = err.message;
  }

  // 3. Busca Partidas
  try {
    state.matches = await apiRequest("/get/games");
    const filterValue = document.getElementById("groupFilter").value;
    ui.renderMatches(state.matches, filterValue);
  } catch (err) {
    erroOcorreu = true;
    erroMensagem = err.message;
  }

  // 4. Busca Estádios
  try {
    state.stadiums = await apiRequest("/get/stadiums");
    ui.renderStadiums(state.stadiums);
  } catch (err) {
    erroOcorreu = true;
    erroMensagem = err.message;
  }

  // Tratamento de Erros e Pós-Carregamento
  if (erroOcorreu && state.teams.length === 0) {
    ui.toggleGlobalError(true, erroMensagem);
    ui.showToast("Falha crítica ao obter informações.");
  } else {
    ui.updateStats(state.teams, state.groups, state.matches, state.stadiums);
    ui.updateTimestamp();
    ui.showToast("Dados do Dashboard atualizados!");
  }
}

async function checkApiHealth() {
  try {
    await apiRequest("/health", true);
    ui.updateHealthStatus(true);
  } catch {
    ui.updateHealthStatus(false);
  }
}

// Configuração de Eventos
function setupEventListeners() {
  // Atualizar Manual
  document.getElementById("refreshBtn").addEventListener("click", async () => {
    await checkApiHealth();
    await loadDashboardData();
  });

  // Filtro de Partidas
  document.getElementById("groupFilter").addEventListener("change", (e) => {
    ui.renderMatches(state.matches, e.target.value);
  });

  // Barra de Pesquisa de Seleções (Tempo real)
  document.getElementById("teamSearch").addEventListener("input", (e) => {
    const term = e.target.value.trim().toLowerCase();
    const resultsContainer = document.getElementById("searchResults");

    if (!term) {
      resultsContainer.innerHTML = "";
      return;
    }

    const filtered = state.teams.filter((team) =>
      (team.name_en || "").toLowerCase().includes(term)
    );
    ui.renderTeams(filtered, resultsContainer);
  });

  // Botão de Recuperação de Erro Global
  document.getElementById("errorRetryBtn").addEventListener("click", () => {
    window.location.reload();
  });

  // Correção de Eventos de Scroll (Módulos isolados)
  document.getElementById("heroExploreBtn").addEventListener("click", () => {
    document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("heroMatchesBtn").addEventListener("click", () => {
    document.getElementById("matchesSection").scrollIntoView({ behavior: "smooth" });
  });
}

function startAutoRefresh() {
  if (state.autoRefreshInterval) clearInterval(state.autoRefreshInterval);
  state.autoRefreshInterval = setInterval(async () => {
    await checkApiHealth();
    await loadDashboardData();
  }, 30000); // Executa a cada 30 segundos em segundo plano
}

// Inicializador do App
document.addEventListener("DOMContentLoaded", async () => {
  setupEventListeners();
  await checkApiHealth();
  await loadDashboardData();
  startAutoRefresh();
});