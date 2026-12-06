import { Bookmark } from "lucide-react"

const Cards = (props) => {
    return (
        <div className="card">

            <div className="top">
                <img src={props.logo} alt="logo" />
                <button> Save <Bookmark size={16} /> </button>

            </div>

            <div className="centre">
                <h3>{props.companyname}<span>{props.date}</span></h3>
                <h2>{props.position}</h2>
                <div className="tag">
                    <h4>{props.tag1}</h4>
                    <h4>{props.tag2}</h4>
                </div>
            </div>

            <div className="bottom">
                <div className="left-bottom">
                    <h3>{props.salary}</h3>
                    <p> {props.location} </p>
                </div>

                <button> Apply Now </button>
            </div>
        </div>

    )
}
export default Cards