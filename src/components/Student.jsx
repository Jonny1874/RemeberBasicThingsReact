import PropTypes from 'prop-types'
const Student = (props) => {  {/*El uso de los props se utiliza para recojer datos de otro componente */}
    return(
        <div>
            <p>Name: {props.name}</p>  
            <p>Age: {props.age}</p>
            <p>student: {props.isStudent ? "yes" : "No"}</p>
        </div>
    )
    
}
Student.propTypes ={
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}

Student.defaultProps = {
    name: "Guest",
    age: 0,
    isStudent: false,
}

export default Student
