import Parent from "./Parent";

function GrandParent() {
    return (
        <>
            <h1>I am a GrandParent</h1>
            <Parent />
        </>
    )
}
export default GrandParent;