import { useDispatch, useSelector } from "react-redux";

import { SelectorInterface } from "../..";
import chipsCross from "../../Assets/chipsCross.svg";
import { ChipsStyledDiv } from "../ChipsContainer/style";
import { storeDeleteTrainingLocations } from "../../Redux/Slices/SelectOption";

const TrainingLocationChipsContainer = () => {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const trainingLocationsArray =
        selector.selectOptionSlice.trainingLocationsArray;

    const handleChipsDelete = (id: string) => {
        const index = trainingLocationsArray.findIndex(
            (item: any) => item._id === id
        );
        const arr = [...trainingLocationsArray];
        arr.splice(index, 1);
        dispatch(storeDeleteTrainingLocations(arr));
    };

    return (
        <ChipsStyledDiv>
            {trainingLocationsArray && trainingLocationsArray.length
                ? trainingLocationsArray.map((item: any) => {
                      return (
                          <span
                              key={item._id}
                              style={{ textTransform: "capitalize" }}
                          >
                              {item?.title}
                              <img
                                  onClick={() => handleChipsDelete(item._id)}
                                  src={chipsCross}
                                  alt="delete"
                              />
                          </span>
                      );
                  })
                : null}
        </ChipsStyledDiv>
    );
};

export default TrainingLocationChipsContainer;
