import { CardCharacters } from "../CardCharacters"

export const SectionCharacters = () => {
    return(
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2>
            <div className="cards-group"></div>
            <CardCharacters nome="Harry"/>
            <CardCharacters nome="Valdemor"/>
        </section>
    )
}