class ApiError extends Error {
    constructor (message: string, public readonly status: number, public readonly data: unknown) {
        super(message)
        this.name = "ApiError"
    }
}

type RequestOptions = Omit<RequestInit, "body"> & {
    body?: unknown
}

export class ApiClient {
    constructor(private readonly baseUrl: string) { }

    private async request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
        const {body, headers, ...requestOptions} = options

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            ...requestOptions,
            credentials: "include",
            headers: {
                ...headers,
                ...(body !== undefined && {
                    "Content-Type": "application/json"
                }),
            }
            body: body === undefined ? undefined : JSON.stringify(body)
        })

        const data = await response.json().catch(() => null)
        if (!response.ok) {
            throw new ApiError(data?.message ?? "Something went wrong", response.status, data)
        }

        return data as T
    }

    get<T>(endpoint: string, options?: RequestInit): Promise<T> {
        return this.request(endpoint, {
            ...options,
            method: "GET"
        })
    }

    post<T>(endpoint: string, body?: unknown): Promise<T> {
        return this.request(endpoint, {method: "POST", body})
    }

    put<T>(endpoint: string, body?: unknown): Promise<T> {
        return this.request(endpoint, {method: "PUT", body})
    }

    patch<T>(endpoint: string, body?: unknown): Promise<T> {
        return this.request(endpoint, {method: "PATCH", body})
    }

    remove<T>(endpoint: string): Promise<T> {
        return this.request(endpoint, {method: "DELETE"})
    }
}