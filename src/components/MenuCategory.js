import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";


const MenuCategory = ({data, showItems, setShowItems}) => {
    // const [showItems, setShowItems] = useState(false);
    const handleClick = () => {
        setShowItems(!showItems);
    }

    const dispatch = useDispatch();

    const handleItem =(item)=>{
        // dispatch an Action
        dispatch(addItem(item))

    }

    return (
        <div className="border p-4 m-2 cursor-pointer align-right" onClick={handleClick}>
            <span className="font-bold text-lg">⌄</span>
            
            {showItems && (
                <>
                <ul >
                    {data}
                <button className="text-left m-4 p-4" onClick={()=>handleItem(data)}>Add</button>
                </ul>
                </>
            )}
        </div>
    );
};

export default MenuCategory;