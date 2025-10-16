import PropTypes from 'prop-types';

/**
 * Componente UserGreeting - Muestra mensaje de bienvenida o de login
 * según si el usuario está autenticado o no
 */
const UserGreeting = (props) => {
    
    // Mensaje de bienvenida cuando el usuario está loggeado
    const WelcomeMessage = <h2 className="welcome-message">
                            welcome {props.username}
                           </h2>

    // Mensaje prompt de login cuando el usuario NO está loggeado
    const loginPromt =    <h2 className="login-promt">
                         please log to continue
                         </h2> 

    // Render condicional: muestra WelcomeMessage si isLoggedIn es true, sino loginPromt
    return (props.isLoggedIn ? WelcomeMessage : loginPromt);

}

/**
 * Validación de PropTypes para las propiedades del componente
 * - Define qué tipo de datos debe recibir y cuáles son obligatorios/opcionales
 */
UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,      // Debe ser booleano (true/false)
    username: PropTypes.string,      // Debe ser string (texto)
}

UserGreeting.defaultProps = {
    isLoggedIn: false,
    username: "Guest",
}
export default UserGreeting