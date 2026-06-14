import PageContent from "../components/PageContent";
import { useRouteError } from "react-router-dom";

function ErrorPage() {
    const error = useRouteError();

    return (
        <PageContent title="An error occurred">
            <p>{JSON.stringify(error)}</p>
        </PageContent>
    );
}

export default ErrorPage;