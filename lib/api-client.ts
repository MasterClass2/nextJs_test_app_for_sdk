/**
 * Centralized API client for making requests to our test endpoints
 * 
 * This is the FRONTEND client (not related to the SDK client)
 * It calls the API routes which are wrapped with the LogSentinel SDK
 */

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
}

/**
 * Simple fetch wrapper with error handling
 * 
 * Makes it easy to call our test API routes from the frontend
 */
export async function apiClient<T = any>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.error || `HTTP ${response.status}` };
    }

    return { data };
  } catch (error) {
    return { error: (error as Error).message };
  }
}
