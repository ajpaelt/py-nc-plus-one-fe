import { getAttendees } from "../api/events"
import { readToken } from "../token/tokenStorage";
import { ApiError } from "../api/client";
import { useState } from "react";
import { type Attendee } from "../types";

export function useAttendees() {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [showAttendees, setShowAttendees] = useState(false)
    const [attendeesList, setAttendeesList] = useState<Attendee[]>([]);

    async function fetchAttendees(event_id: number) {
        setError(null)
        setIsLoading(true)
        const token = readToken();
        try {
            const data = await getAttendees(event_id, token!)
            setAttendeesList(data)
            setShowAttendees(true)
        }
        catch (err) {
            setError(err instanceof ApiError ? err.message : "Something went wrong")
        } finally {
            setIsLoading(false)
        }
    }
    return {isLoading, error, fetchAttendees, attendeesList, showAttendees, setShowAttendees}
}