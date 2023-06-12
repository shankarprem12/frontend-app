import { useParams } from "react-router";

function UserDetails() {
    const params = useParams();
    // console.log(params.id);

    return <div>UserDetails {params.id}</div>;
}

export default UserDetails;
