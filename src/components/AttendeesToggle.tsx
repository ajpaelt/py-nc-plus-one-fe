import { useAttendees } from "../hooks/useAttendees";

export default function AttendeesToggle(props : {event_id: number}) {
    const {event_id} = props
    const { isLoading, error, attendeesList, fetchAttendees, showAttendees, setShowAttendees } = useAttendees()

    if(isLoading) return <p>Loading Attendees...</p>
    if (error) return (<div>
                        <p role="alert">{error}</p>
                        </div>)


    return (
        <>
        {showAttendees ? <button onClick={() => setShowAttendees(false)}>Hide Attendees</button> : <button onClick={() => fetchAttendees(event_id)}>Show Attendees</button>}
        {showAttendees && (attendeesList.length > 0 ? attendeesList.map((attendee) => <li key={attendee.id}>{attendee.name}, {attendee.email}</li>) : <p>No Attendees...</p>)}
        </>
    )
}