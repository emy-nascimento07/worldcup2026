// Usando a API original de forma segura através do proxy invisível
const BASE_URL = "https://corsproxy.io/?https://worldcup26.ir";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMzE0ZTljNWE5YjM0NGQyYmE5OGE0NiIsImlhdCI6MTc4MTYxNjI5MSwiZXhwIjoxNzg4ODczODkxfQ.f9WI7VmOjEMRwR7ka3rYBvdslvvDrrjSSqXiDJzDrXQ";

// Auxiliar para controlar o tempo limite da requisição (Timeout)
async function fetchWithTimeout(url, options, timeout = 25000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// Função de requisição adaptada perfeitamente ao que seu app.js espera
export async function apiRequest(endpoint, isPublic = false) {
  try {
    const headers = {
      "Accept": "application/json"
    };

    if (!isPublic) {
      headers["Authorization"] = `Bearer ${TOKEN}`;
    }

    const config = {
      method: "GET",
      headers: headers
    };

    // Monta a URL injetando o endpoint no formato do proxy
    const response = await fetchWithTimeout(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      if (response.status === 401) throw new Error("Sessão expirada ou token inválido.");
      if (response.status === 429) throw new Error("Muitas requisições. Vá devagar!");
      if (response.status >= 500) throw new Error("O servidor está instável no momento.");
      throw new Error(`Erro na API: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error("A conexão demorou muito para responder (Timeout).");
    }
    throw error;
  }
}