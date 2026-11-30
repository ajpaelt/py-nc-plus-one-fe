import { useEvent } from "../hooks/useEvent"
import { useParams } from "react-router"
import NotFoundPage from "./NotFoundPage"
import EventsDetails from "../components/EventDetails"
import RSVPToggle from "../components/RSVPToggle"
import { Link } from "react-router"
import { useUserContext } from "../context/UserContext"
import AttendeesToggle from "../components/AttendeesToggle"

export default function EventPage() {
    const { eventId } = useParams()
    const { userState } = useUserContext()
    let regEx = /[a-z]/
    if (regEx.test(eventId!.trim())) {
        return (
            <NotFoundPage/>
        )
    }
    const { event, isLoading, error, refetch } = useEvent(Number(eventId))
    const e = event[0]

    if( isLoading ) return <p>Loading Event...</p>
    if (error) return (<div>
                        <p role="alert">{error}</p>
                        <button className="btn" onClick={() => refetch()}>Retry</button>
                        </div>)
    if (event.length === 0) return <p>No Events...</p>

    return (
        <>
            <EventsDetails id={e.id} title={e.title} starts_at={e.starts_at} ends_at={e.ends_at} location={e.location} address={e.address} capacity={e.capacity} org_id={e.org_id} created_at={e.created_at}/>
            <RSVPToggle id={e.id}/>

            {userState.status === "success" && e.org_id === userState.user.id && (
                <>
                    <Link to={`/events/${eventId}/update`}>
                        Update Event
                    </Link>
                    <AttendeesToggle event_id={e.id} />
                </>) }

        </>
    )
}