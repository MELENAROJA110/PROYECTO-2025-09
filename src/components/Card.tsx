import {Fragment, ReactNode} from "react";

interface CardProps {
children: ReactNode;
}

function Card(props: CardProps){

    const {children} = props;
    

    return (
        <div className="card" style={{
            width: "1920px"
        }}>
        <div className="card-body">{children}
        </div>
      </div>
    ) 
}


interface CardBodyProps {
   title: string,
   text: string
}

export function CardBody(props: CardBodyProps){
    const {title,text} = props;
    return (
<Fragment>
    <h5 className="card-title">{title}</h5>
      <h6 className="card-subtitle mb-2 text-body-secondary">Card subtitle</h6>
      <p className="card-text">{text}</p>
      <a href="#" className="card-link">Card link</a>
      <a href="#" className="card-link">Another link</a>
      </Fragment>
    );
    
}

export default Card;