import React from 'react';
import ComponenteC from './ComponenteC';

function ComponenteB(props) {
    return (
        <div>
            <h3>Componente B</h3>
            <p>Usuario recibido: {props.user}</p>
            <ComponenteC user={props.user} />
        </div>
    );
}

export default ComponenteB