import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacters = () => {
    return(
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2>
            <div className="cards-group">

            <CardCharacters nome="Harry"/>
            <CardCharacters nome="Valdemor"/>
            </div>
        </section>
    )
}