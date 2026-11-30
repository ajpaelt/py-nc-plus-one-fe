    export default function formatEventDate(start: string, end: string) {
        const startDate = new Date(start)
        const endDate = new Date(end)

        const options: Intl.DateTimeFormatOptions = {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }

        const formattedStart = startDate.toLocaleString("en-UK", options)
        const formattedEnd = endDate.toLocaleString("en-UK", options)

        return [formattedStart, formattedEnd]
    }
