import "./style.css"

export const CardCharacters = ({ 
    nome, 
    apelido, 
    casa, 
    ator, 
    nascimento, 
    filhos, 
    imagem 
}) => {
    const calcularIdade = (dataString) => {
        if (!dataString) return "Desconhecida"
        const nascimentoData = new Date(dataString)
        if (isNaN(nascimentoData)) return dataString
        
        const hoje = new Date()
        let idade = hoje.getFullYear() - nascimentoData.getFullYear()
        const mes = hoje.getMonth() - nascimentoData.getMonth()
        
        if (mes < 0 || (mes === 0 && hoje.getDate() < nascimentoData.getDate())) {
            idade--
        }
        return `${idade} anos`
    }

    return (
        <div className="card">
            <img src={imagem} alt={nome} />
            <h3>{nome}</h3>
            <p>Apelido: {apelido}</p>
            <p>Casa: {casa || "Sem casa"}</p>
            <p>Ator/Atriz: {ator}</p>
            <p>Idade: {calcularIdade(nascimento)} ({nascimento})</p>
            {filhos && filhos.length > 0 && (
                <p>Filhos: {filhos.join(", ")}</p>
            )}
        </div>
    )
}