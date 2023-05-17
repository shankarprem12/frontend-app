import { useDispatch, useSelector } from "react-redux";

import { ChipsStyledDiv } from "./style";
import { SelectorInterface } from "../..";
import chipsCross from "../../Assets/chipsCross.svg";
import { SelectOptionChipsInterface } from "./ChipsContainer";
import { storeDeleteSelectItem } from "../../Redux/Slices/SelectOption";
import { SelectOptionArrayInterface } from "../../Redux/Slices/Slices";

const ChipsContainer = () => {
    const dispatch = useDispatch();
    const selector = useSelector((store: SelectorInterface) => store);
    const chipsArray = selector.selectOptionSlice.array;

    const handleChipsDelete = (id: string) => {
        const index = chipsArray.findIndex(
            (item: SelectOptionArrayInterface) => item._id === id
        );
        const arr = [...chipsArray];
        arr.splice(index, 1);
        dispatch(storeDeleteSelectItem(arr));
    };

    return (
        <ChipsStyledDiv>
            {chipsArray.length
                ? chipsArray.map((item: SelectOptionChipsInterface) => (
                      <span key={item._id}>
                          {item.name}
                          <img
                              onClick={() => handleChipsDelete(item._id)}
                              src={chipsCross}
                              alt="delete"
                          />
                      </span>
                  ))
                : null}
        </ChipsStyledDiv>
    );
};

export default ChipsContainer;
