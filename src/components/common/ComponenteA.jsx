import React, { useState } from "react";
import ComponenteB from './ComponenteB';

function ComponenteA() {
    const [user, setUser] = useState("BroCode");

    return (
        <div>
            <h1>ComponentA</h1>
            <h2>{`Hello ${user}`}</h2>
            <ComponenteB user={user} />
        </div>
    );
}

export default ComponenteA;