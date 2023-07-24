import SportsBasketballIcon from "@mui/icons-material/SportsBasketball";
import SportsIcon from "@mui/icons-material/Sports";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import { useNavigate } from "react-router";

import { DashboardSection } from "./style";
import Paths from "../../../../utils/Paths";
import { numberFormatter } from "../../../../global";
import DataTiles from "../../../../Components/Admin/DataTiles";

const revenue = 10000;

function Dashboard() {
    const navigate = useNavigate();

    return (
        <DashboardSection>
            <DataTiles
                icon={<SportsBasketballIcon fontSize="large" />}
                title="Total number of Players"
                value="100"
                func={() => navigate(Paths.USER_MANAGEMENT)}
            />
            <DataTiles
                icon={<SportsIcon fontSize="large" />}
                title="Total number of Coaches"
                value="50"
                func={() =>
                    navigate(`${Paths.USER_MANAGEMENT}?page=1&role=coach`)
                }
            />
            <DataTiles
                icon={<CurrencyRupeeIcon fontSize="large" />}
                title="Total Revenue generated"
                value={`₹ ${numberFormatter(revenue)}`}
                func={() => navigate(Paths.TRANSACTIONS)}
            />
        </DashboardSection>
    );
}

export default Dashboard;
