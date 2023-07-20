import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsIcon from "@mui/icons-material/Sports";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import DataTiles from "../../../../Components/Admin/DataTiles";
import { DashboardSection } from "./style";
import { numberFormatter } from "../../../../global";

const revenue = 10000;

function Dashboard() {
    return (
        <DashboardSection>
            <DataTiles
                icon={<SportsBasketballIcon fontSize="large" />}
                title="Total number of Players"
                value="100"
            />
            <DataTiles
                icon={<SportsIcon fontSize="large" />}
                title="Total number of Coaches"
                value="50"
            />
            <DataTiles
                icon={<CurrencyRupeeIcon fontSize="large" />}
                title="Total Revenue generated"
                value={`₹ ${numberFormatter(revenue)}`}
            />
        </DashboardSection>
    );
}

export default Dashboard;
