import { Link } from "react-router-dom";
import { StyledBatchSection } from "./style";
import createBatchButton from "../../../../Assets/createBatchButton.svg";
import Paths from "../../../../utils/Paths";

function Batches() {
    return (
        <StyledBatchSection>
            <header>
                <h1>
                    <span>Hello</span> Dharmendra
                </h1>
            </header>
            <section>
                <Link className="create_batch_large" to={Paths.CREATE_BATCH}>
                    Create a Batch
                    <img src={createBatchButton} alt="add-batch" />
                </Link>
            </section>
        </StyledBatchSection>
    );
}

export default Batches;
