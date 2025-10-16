import React, { useContext } from "react"
import {UserContext} from "./ComponenteA.jsx"

function ComponenteD(props){

const user = useContext(UserContext);

    return(
        <div>
            <h1>Componente D</h1>
            <h2>{`Bye ${props.user}`}</h2>
        </div>
    )
}

export default ComponenteD