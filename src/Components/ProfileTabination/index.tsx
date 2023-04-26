import { Link } from "react-router-dom";
import { ProfileTabinationPropsInterface } from "./ProfileTabination";
import { ProfileTabinationDiv } from "./style";

function ProfileTabination({
    path1,
    path2,
    link1,
    link2,
    addActive1,
    addActive2,
}: ProfileTabinationPropsInterface) {
    return (
        <ProfileTabinationDiv>
            <Link className={addActive1 ? "active" : ""} to={path1} replace>
                {link1}
            </Link>
            <Link className={addActive2 ? "active" : ""} to={path2} replace>
                {link2}
            </Link>
        </ProfileTabinationDiv>
    );
}

export default ProfileTabination;
