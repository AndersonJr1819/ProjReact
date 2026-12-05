import { useState, useEffect } from "react"
import { CardCharacters } from "../CardCharacters"
import "./style.css"

export const SectionCharacters = () => {
    const [personagens, setPersonagens] = useState([])
    const [carregando, setCarregando] = useState(true)

    useEffect(() => {
        fetch("https://potterapi-fedeperin.vercel.app/pt/characters")
            .then((res) => res.json())
            .then((data) => {
                setPersonagens(data)
                setCarregando(false)
            })
            .catch((error) => {
                console.error("Erro ao buscar personagens:", error)
                setCarregando(false)
            })
    }, [])

    return (
        <section className="section-characters">
            <h2>Nossos <span>Personagens</span></h2>
            
            {carregando ? (
                <p>Carregando personagens...</p>
            ) : (
                <div className="cards-group">
                    {personagens.map((personagem) => (
                        <CardCharacters 
                            key={personagem.index} 
                            nome={personagem.fullName}
                            apelido={personagem.nickname}
                            casa={personagem.hogwartsHouse}
                            ator={personagem.interpretedBy}
                            nascimento={personagem.birthdate}
                            filhos={personagem.children}
                            imagem={personagem.image}
                        />
                    ))}
                </div>
            )}
        </section>
    )
}