import React, { useContext } from "react";
import ComponenteD from "./ComponenteD";
import {UserContext} from "./ComponenteA"

function ComponenteC(){

const user = useContext(UserContext);

    return(
        <div>
            <h1>ComponenteC</h1>
            <h2>{`Hello again ${user}`}</h2>
            <ComponenteD />
        </div>
    );
}

export default ComponenteC