import { useState } from "react"

const useToggle = (defaultValue) => {
    const [value, setToggleValue] = useState(defaultValue);
    function toggleValue(val) {
        if(typeof value != 'boolean') {
            setToggleValue(!value);
        } else {
            setToggleValue(val);
        }
    }
    return [ value, toggleValue ];
}

export default useToggle;