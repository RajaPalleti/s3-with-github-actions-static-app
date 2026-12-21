import { useContext } from "react";
import FamilyContext from "../FamilyData";

function Kid() {
    const familyData = useContext(FamilyContext);
    return (
        <>
            <h1>I am a Kid and i have familyData</h1>
            {familyData}
        </>
    )
}
export default Kid;