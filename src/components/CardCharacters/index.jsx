import IlustrationHarryPotter from "../../assets/illustracaoHarry.svg"
import "./style.css"

export const CardCharacters = ({nome}) => {
    return(
        <div className="card"> 
            <img src={IlustrationHarryPotter} alt="Harry potter" />
            <h3>{nome}</h3>
        </div>
    )
}