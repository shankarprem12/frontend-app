import { ProfileTabinationDiv } from "./style";

function ProfileTabination({
    link1,
    link2,
    addActive1,
    addActive2,
    setTabination,
}: any) {
    return (
        <ProfileTabinationDiv>
            <p
                className={addActive1 ? "active" : ""}
                onClick={() => setTabination(link1)}
            >
                {link1}
            </p>
            <p
                className={addActive2 ? "active" : ""}
                onClick={() => setTabination(link2)}
            >
                {link2}
            </p>
        </ProfileTabinationDiv>
    );
}

export default ProfileTabination;
