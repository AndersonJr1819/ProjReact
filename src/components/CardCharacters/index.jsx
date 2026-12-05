import IlustrationHarryPotter from "../../assets/illustracaoHarry.svg"
import "./style.css"

export const CardCharacters = () => {
    return(
        <div className="card"> 
            <img src={IlustrationHarryPotter} alt="Harry potter" />
            <h3>Harry Potter</h3>
        </div>
    )
}