import UpdateEventForm from "../components/UpdateEventForm";
import { useParams } from "react-router";
import NotFoundPage from "./NotFoundPage";
import { useEvent } from "../hooks/useEvent";
import { useUserContext } from "../context/UserContext";

export default function UpdateEventPage() {
    const { eventId } = useParams()
    const { userState } = useUserContext()
    let RegEx = /[a-z]/
    if (RegEx.test(eventId!.trim())) {
        return (
            <NotFoundPage/>
        )
    }
    const { event, isLoading, error, refetch } = useEvent(Number(eventId))
    if( isLoading) return <p>Loading Events...</p>
    if (error) return (<div>
                        <p role="alert">{error}</p>
                        <button className="btn" onClick={() => refetch()}>Retry</button>
                        </div>)
    if (!event.length) return <NotFoundPage/>

    const e = event[0]

    if (userState.status !== "success") {
        return 
    }

    if (e.org_id !== userState.user.id) {
    return <p>You are not authorised to update this event.</p>
    }

    return (
        <>
            <UpdateEventForm  id={e.id} description={e.description} title={e.title} starts_at={e.starts_at} ends_at={e.ends_at} location={e.location} org_id={e.org_id} created_at={e.created_at}/>
        </>
    )
}