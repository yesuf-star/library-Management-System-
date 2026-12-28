const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost/libraryMgtSystem/backend"
).replace(/\/$/, "");

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      ...options,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      "Cannot connect to the backend. Check that XAMPP Apache and MySQL are running."
    );
  }

  let result: ApiResponse<T>;

  try {
    result = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new Error(
      `The server returned an invalid response (HTTP ${response.status}). Check the PHP error log.`
    );
  }

  if (!response.ok || result.success !== true) {
    throw new Error(
      result.message || `Request failed with status ${response.status}.`
    );
  }

  return result.data;
}
