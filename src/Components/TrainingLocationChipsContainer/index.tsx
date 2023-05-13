import { useDispatch, useSelector } from "react-redux";

import { ChipsStyledDiv } from "../ChipsContainer/style";
import { SelectorInterface } from "../..";
import chipsCross from "../../Assets/chipsCross.svg";
import { storeDeleteTrainingLocations } from "../../Redux/Slices/SelectOption";

const TrainingLocationChipsContainer = () => {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const trainingLocationsArray =
        selector.selectOptionSlice.trainingLocationsArray;

    const handleChipsDelete = (id: string) => {
        const index = trainingLocationsArray.findIndex(
            (item: any) => item === id
        );
        const arr = [...trainingLocationsArray];
        arr.splice(index, 1);
        dispatch(storeDeleteTrainingLocations(arr));
    };

    return (
        <ChipsStyledDiv>
            {trainingLocationsArray && trainingLocationsArray.length
                ? trainingLocationsArray.map((item: any) => (
                      <span key={item}>
                          {item}
                          <img
                              onClick={() => handleChipsDelete(item)}
                              src={chipsCross}
                              alt="delete"
                          />
                      </span>
                  ))
                : null}
        </ChipsStyledDiv>
    );
};

export default TrainingLocationChipsContainer;
