import { Link } from "react-router";
import type { EventsItem } from "../types";
import formatEventDate from "../lib/lib";


export default function EventCard(props: EventsItem) {
    const { id, title, starts_at: start, ends_at: end, location: loc } = props


    const [formattedStart, formattedEnd] = formatEventDate(start, end)

    return (
        <li className="event-card">
            <Link to={`/events/${id}`}>
                <h4>
                    Event: {id}, {title}
                </h4>
            </Link>
            <p>
                {loc}
            </p>
            <p>
                starts: {formattedStart}, ends: {formattedEnd}
            </p>
        </li>
    )
}