export async function apiRequest(path: string, options: RequestInit = {}): Promise<any> {
    const token = localStorage.getItem("token");

    const res = await fetch(`${path}`, {
        ...options,
        headers: {
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    if (res.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/";
        throw new Error("Unauthorized");
    }

    if (!res.ok) {
        throw new Error("API error");
    }

    return res.json();
}