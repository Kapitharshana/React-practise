import HTM from "./assets/HTML.png";
import PropTypes from 'prop-types';


function Course({ 
    name = "Code io Course", 
    price = "Learn more", 
    image = HTM ,
    rate = 2.3,
    show
}) {

    if (show== true){
    return(
        <div className='card'>
            <img src={image} alt="course" />        
            <p>{name}</p>
            <p>{price}</p>
            <p>{rate}</p>
        </div>
    );
}
    else{
        return(
            <div className='card'> Course not availabe</div>
        )
    }
 
}
 Course.propTypes = {
    name: PropTypes.string,
    price: PropTypes.number,
    rate: PropTypes.number,
    show: PropTypes.bool
}

export default Course;
