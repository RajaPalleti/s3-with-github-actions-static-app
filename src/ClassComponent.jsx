import Student from "./Student";

function ClassComponent() {
    return (
        <div style={{ backgroundColor: 'lightblue', padding: '20px' }}>
            <h1>Class Component</h1>
            <Student />
        </div>
    )
}

export default ClassComponent;