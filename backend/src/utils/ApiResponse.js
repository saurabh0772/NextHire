/**
 * Standardized API response wrapper that preserves domain-specific top-level keys
 * expected by existing frontend clients.
 */
export class ApiResponse {
    constructor(statusCode, payload = {}, message) {
        this.statusCode = statusCode;
        this.success = statusCode < 400;

        if (message !== undefined) {
            this.message = message;
        }

        if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
            Object.assign(this, payload);
        }
    }
}

