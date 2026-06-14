import EventItem from '../components/EventItem';
import { useRouteLoaderData, redirect } from 'react-router-dom';

function EventDetailPage() {
    const data = useRouteLoaderData('event-detail');
    return (
        <>
            <EventItem event={data.event} />
        </>
    );
}

export default EventDetailPage;


export async function loader({ request, params }) {
    const id = params.eventId;
    const response = await fetch(`http://localhost:8080/events/${id}`);
    if (!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not fetch event' }), { status: 500 });
    } else {
        return response;
    }
}

export async function action({ request, params }) {
    const id = params.eventId;
    const response = await fetch(`http://localhost:8080/events/${id}`, {
        method: request.method,
    });
    if (!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not delete event' }), { status: 500 });
    } else {
        return redirect('/events');
    }
}