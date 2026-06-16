const BASE_URL = "https://worldcup26.ir";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMzE0ZTljNWE5YjM0NGQyYmE5OGE0NiIsImlhdCI6MTc4MTYxNjI5MSwiZXhwIjoxNzg4ODczODkxfQ.f9WI7VmOjEMRwR7ka3rYBvdslvvDrrjSSqXiDJzDrXQ";

async function fetchWithTimeout(url, options, timeout = 12000) {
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

export async function apiRequest(endpoint, isPublic = false) {
  try {
    const headers = isPublic ? {} : {
      "Authorization": `Bearer ${TOKEN}`,
      "Content-Type": "application/json"
    };

    const response = await fetchWithTimeout(`${BASE_URL}${endpoint}`, {
      method: "GET",
      headers
    });

    if (!response.ok) {
      if (response.status === 401) throw new Error("Sessão expirada ou token inválido.");
      if (response.status === 429) throw new Error("Muitas requisições. Vá devagar!");
      if (response.status >= 500) throw new Error("O servidor da Copa está instável no momento.");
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