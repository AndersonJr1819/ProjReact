import logoGithub from "../../assets/logoGitHub.svg"
import "./style.css"

export const Header = () => {
    return(
        <header>
            <span>AndersonJr1819</span>
            <img src={logoGithub} alt="" />
        </header>
    )
}