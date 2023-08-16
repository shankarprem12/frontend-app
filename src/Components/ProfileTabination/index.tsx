import { Container } from "@mui/material";
import Paths from "../../utils/Paths";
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
            <Container>
                <p
                    className={addActive1 ? "active" : ""}
                    onClick={() => setTabination(link1)}
                >
                    {link1 === `${Paths.PROFILE}/${Paths.BATCHES}`
                        ? "My Batches"
                        : link1}
                </p>
                <p
                    className={addActive2 ? "active" : ""}
                    onClick={() => setTabination(link2)}
                >
                    {link2 === Paths.STUDENTS ? "My Players" : link2}
                </p>
            </Container>
        </ProfileTabinationDiv>
    );
}

export default ProfileTabination;
