import { BatchDetailsArticle } from "./style";

function BatchDetailsComponent({ batch, children, sportLogo }: any) {
    return (
        <BatchDetailsArticle>
            <header>
                <img src={sportLogo} alt="sport-logo" />
                <div>
                    <h3>{batch?.batchName}</h3>
                    <h4>{batch?.sport.name}</h4>
                </div>
            </header>

            <div>
                <div>
                    <p>Gender</p>
                    <p>{batch?.gender}</p>
                </div>
                <div>
                    <p>Age Group</p>
                    <p>{`${batch?.minAge}-${batch?.maxAge}`}</p>
                </div>
                <div>
                    <p>Time Slot</p>
                    <p>Morning 07:00 AM - 08:00 AM</p>
                </div>
                <div>
                    <p>Venue</p>
                    <p>{batch?.venue.title}</p>
                </div>
                <div>
                    <p>Batch Strength</p>
                    <p>{batch?.batchStrength}</p>
                </div>
            </div>
            {children}
        </BatchDetailsArticle>
    );
}

export default BatchDetailsComponent;
