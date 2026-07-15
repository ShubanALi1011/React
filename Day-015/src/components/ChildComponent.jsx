import React from 'react'

const ChildComponent = React.memo(
    (props) => {
        console.log("Child component re-renderd")
        return (
            <div>
                <button onClick={props.handleClick}>
                    {props.buttonName}
                </button>
            </div>
        )
    }
)

export default ChildComponent

// React.memo -> wrap -> component -> component re-render tabhi huga jab props change honge naho toh re-render nhi huga

// React.memo ki limitation ha k jab props me fun pass huga to kaam nhi kry ga ( re-render huga )