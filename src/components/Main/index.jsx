import ilustrationHarryPotter from "../../assets/illustracaoHarry.svg"
import LogoHarryPotter from "../../assets/logoHarryPotter.svg"
import "./style.css" 

export const Main = () => {
    return(
        <main>
            <img src={ilustrationHarryPotter} alt="imagem do harry potter " />
            <div className="content-main">
                <img src={LogoHarryPotter} alt="Logo do harry potter" />
                <h1>Bem-vindo ao <span>consumo de API</span> do harry potter</h1>
                <p>aqui vc encontrara informações sobre os personagens da saga</p>
                <div className="container-btn-main">
                    <button className="btn-primary">Veja agora</button>
                    <button className="btn-secondary">Saiba Mais</button>
                </div>
            </div>
        </main>
    )
}