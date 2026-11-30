import { useState } from "react"
import { useUpdateEvent } from "../hooks/useUpdateEvent"
import { type SubmitEvent } from "react"
import { ApiError } from "../api/client"
import { useVenues } from "../hooks/useVenues"
import type { Event, PatchEvent } from "../types"


export default function UpdateEventForm(props: Event) {
    const { id, title, description, starts_at: start, ends_at: end, location} = props
    const [eventTitle, setEventTitle] = useState<string>(title)
    const [desc, setDesc] = useState<string>(description ?? "")
    const [startsAt, setStartsAt] = useState<string>(start)
    const [endsAt, setEndsAt] = useState<string>(end)

    const { venues } = useVenues()
    const curVenue = venues.find((venue) => venue.name === location)
    const [venueId, setVenueId] = useState<number | undefined>()

    

    const {isLoading, error, isUpdated, updateEvent} = useUpdateEvent(id)

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const body: PatchEvent = {};
        if (eventTitle !== title) {
            body.title = eventTitle;
        }
        if (desc !== description) {
            body.description = desc;
        }
        if (startsAt !== start) {
            body.starts_at = startsAt;
        }
        if (endsAt !== end) {
            body.ends_at = endsAt;
        }
        if (venueId !== curVenue?.id) {
            body.venue_id = venueId;
        }
        await updateEvent(body)


    }
    
    return (
    <>
        <form className="auth-form" onSubmit={handleSubmit}>
            <label className="new-event-form__label" htmlFor="new-event-title">
                Title:  
            </label>
            <input name="title"
            id="new-event-title"
            className="new-event-input"
            required
            autoFocus
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)} />
            <label className="new-event-form__label" htmlFor="new-event-desc">
                Description:
            </label>
            <textarea name="desc"
            id="new-event-desc"
            className="new-event-input" 
            value={desc}
            maxLength={255}
            onChange={(e) => setDesc(e.target.value)} />
            <label className="new-event-form__label" htmlFor="new-event-start">
                Start:  
            </label>
            <input name="start"
            id="new-event-start" 
            className="new-event-input"
            type="datetime-local"
            required
            value={startsAt}
            onChange={(e) => setStartsAt(e.target.value)} />
            <label className="new-event-form__label" htmlFor="new-event-end">
                End:  
            </label>
            <input name="end"
            id="new-event-end" 
            className="new-event-input"
            type="datetime-local"
            required
            value={endsAt}
            onChange={(e) => setEndsAt(e.target.value)} />
            <label className="new-event-form__label" htmlFor="new-event-venueId">
                Venue Id:
            </label>
                <select value={venueId ?? curVenue?.id ?? ""} onChange={(e) => setVenueId(Number(e.target.value))}
                    name="venueId"
                    id="new-event-venueId"
                    className="new-event-input"
                    required>
                    <option value="" disabled>Select Venue</option>
                    {venues.map((venue) => (<option key={venue.id} value={venue.id}>{venue.name}</option>))}
                </select>
            <button type="submit" name="btn" value="register">Update Event</button>    
        </form>
    </>
)
}
