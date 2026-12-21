import { useState } from "react";

function Skills() {
    const [skills, setSkills] = useState([]);
    const handleCheckboxChange = (event) => {
        const skill = event.target.value;
        if(skills.includes(skill)) {
            setSkills(skills.filter((s) => s !== skill));
        } else {
            setSkills([...skills, skill]);
        }
    };
    return (
        <div>
            <h2>Skills</h2>
            <div>
                <input type="checkbox" value="JavaScript" onChange={handleCheckboxChange} id="javascript" />
                <label htmlFor="javascript">JavaScript</label>
            </div>
            <div>
                <input type="checkbox" value="React" onChange={handleCheckboxChange} id="react" />
                <label htmlFor="react">React</label>
            </div>
            <div>
                <input type="checkbox" value="Node.js" onChange={handleCheckboxChange} id="nodejs" />
                <label htmlFor="nodejs">Node.js</label>
            </div>
            <h1>My Skills: {skills.join(', ')}</h1>
        </div>
    );
}

export default Skills;