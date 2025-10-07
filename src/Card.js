import { Link } from "react-router-dom";

function Card(props){
    return(
        <>
        <div className="card card1" style={{width:400}}>
       <img className="card-img-top" src={props.img} alt="Card image" />
       <div className="card-body">
        <h4 className="card-title">{props.id} {props.name}</h4>
        <p className="card-text">{props.price}</p>
         <p className="card-text">{props.category}</p>
        <a href="#" className="btn btn-primary">See Profile</a>
        <Link to={`/product/${props.id}`}>readmore</Link>
       </div>
       </div>
         </>
    )
}

export default Card;