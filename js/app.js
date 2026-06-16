import { apiRequest } from "./api.js";

import * as ui from "./ui.js";

// Estado Centralizado da Aplicação

let state = {
  teams: [],

  groups: [],

  matches: [],

  stadiums: [],

  autoRefreshInterval: null,
};

// Gerenciador Inteligente de Requisições Individuais (Evita travamentos totais do Dashboard)

// js/app.js - Substitua a função loadDashboardData por esta:

async function loadDashboardData() {
  ui.toggleGlobalError(false);

  let erroOcorreu = false;

  let erroMensagem = "";

  // PASSO 1: Baixa primeiro as Seleções (Base de dados para os cruzamentos)

  try {
    const resposta = await apiRequest("/get/teams");

    state.teams =
      resposta.teams ||
      resposta.data ||
      (Array.isArray(resposta) ? resposta : []);

    ui.renderTeams(state.teams);
  } catch (err) {
    erroOcorreu = true;

    erroMensagem = err.message;

    console.error("Erro ao carregar seleções:", err);
  }

  // PASSO 2: Baixa os Estádios (Base de dados para as partidas)

  try {
    const resposta = await apiRequest("/get/stadiums");

    state.stadiums =
      resposta.stadiums ||
      resposta.data ||
      (Array.isArray(resposta) ? resposta : []);

    ui.renderStadiums(state.stadiums);
  } catch (err) {
    erroOcorreu = true;

    erroMensagem = err.message;

    console.error("Erro ao carregar estádios:", err);
  }

  // PASSO 3: Carrega os Grupos (Agora com garantia de que state.teams existe)

  try {
    const resposta = await apiRequest("/get/groups");

    state.groups =
      resposta.groups ||
      resposta.data ||
      (Array.isArray(resposta) ? resposta : []);

    ui.renderizarGrupos(state.groups, state.teams);
  } catch (err) {
    erroOcorreu = true;

    erroMensagem = err.message;

    console.error("Erro ao carregar grupos:", err);
  }

  // PASSO 4: Carrega as Partidas (Com garantia de que times e estádios existem)

  try {
    const resposta = await apiRequest("/get/games");

    state.matches =
      resposta.games ||
      resposta.matches ||
      resposta.data ||
      (Array.isArray(resposta) ? resposta : []);

    const filterValue = document.getElementById("groupFilter").value;

    ui.renderMatches(state.matches, filterValue, state.teams, state.stadiums);
  } catch (err) {
    erroOcorreu = true;

    erroMensagem = err.message;

    console.error("Erro ao carregar partidas:", err);
  }

  // Atualização de Estatísticas do Dashboard

  if (erroOcorreu && state.teams.length === 0) {
    ui.toggleGlobalError(true, erroMensagem);

    ui.showToast("Falha crítica ao obter informações.");
  } else {
    ui.updateStats(state.teams, state.groups, state.matches, state.stadiums);

    ui.updateTimestamp();

    ui.showToast("Dados do Dashboard atualizados com sucesso!");
  }
}

// Função para carregar jogadores por ID da Seleção (Com scroll automático)
async function loadTeamPlayers(teamId) {
  const container = document.getElementById("playersContainer");
  const section = document.getElementById("playersSection");
  
  if (container) container.innerHTML = `<div class="loading-card">Carregando jogadores...</div>`;
  if (section) section.classList.remove("hidden");
  
  // Rola a tela suavemente até a seção de jogadores
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  
  try {
    const resposta = await apiRequest(`/get/teams/${teamId}/players`); 
    const players = resposta.players || resposta.data || (Array.isArray(resposta) ? resposta : []);
    
    ui.renderPlayers(players);
  } catch (err) {
    console.error("Erro ao carregar jogadores:", err);
    if (container) container.innerHTML = `<div class="loading-card">Não foi possível carregar os jogadores.</div>`;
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
    ui.renderMatches(
      state.matches,
      e.target.value,
      state.teams,
      state.stadiums,
    );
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
      (team.name_en || "").toLowerCase().includes(term),
    );

    ui.renderTeams(filtered, resultsContainer);
  });

  // Botão de Recuperação de Erro Global
  document.getElementById("errorRetryBtn").addEventListener("click", () => {
    window.location.reload();
  });

  // Correção de Eventos de Scroll
  document.getElementById("heroExploreBtn").addEventListener("click", () => {
    document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("heroMatchesBtn").addEventListener("click", () => {
    document
      .getElementById("matchesSection")
      .scrollIntoView({ behavior: "smooth" });
  });
}

function startAutoRefresh() {
  if (state.autoRefreshInterval) clearInterval(state.autoRefreshInterval);
  state.autoRefreshInterval = setInterval(async () => {
    await checkApiHealth();
    await loadDashboardData();
  }, 30000);
}

document.addEventListener("DOMContentLoaded", async () => {
  setupEventListeners();
  checkApiHealth();
  await loadDashboardData();
  startAutoRefresh();
});
