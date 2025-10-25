import { useDispatch, useSelector } from "react-redux";
import { changeFilter } from "../redux/actions";

export const Filter = () => {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.filter);

  return (
    <input
      type="text"
      value={filter}
      onChange={e => dispatch(changeFilter(e.target.value))}
      placeholder="Пошук контактів"
    />
  );
};
