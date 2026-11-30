import { type PatchEvent } from "../types"
import { patchEvent } from "../api/events"
import { readToken } from "../token/tokenStorage";
import { ApiError } from "../api/client";
import { useState } from "react";

export function useUpdateEvent(event_id: number) {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isUpdated, setIsUpdated] = useState(false)

    async function updateEvent(body: PatchEvent) {
        setError(null)
        setIsUpdated(false)
        setIsLoading(true)
        const token = readToken();
        try {
            await patchEvent(event_id, body, token!)
            setIsUpdated(true)   
        }
        catch (err) {
            setError(err instanceof ApiError ? err.message : "Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }
    return {isLoading, error, isUpdated, updateEvent}
}