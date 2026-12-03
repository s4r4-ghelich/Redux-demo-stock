import { useDispatch, useSelector } from "react-redux";
import { buyMilk } from "../redux/milk/milkActions";

function MilkContainer() {
  const milk = useSelector((state) => state.milk);
  const dispatch = useDispatch();
  return (
    <div>
      <h2>number of milk :{milk.numOfMilks}</h2>
      <button onClick={() => dispatch(buyMilk())}>buy a milk</button>
    </div>
  );
}

export default MilkContainer;
