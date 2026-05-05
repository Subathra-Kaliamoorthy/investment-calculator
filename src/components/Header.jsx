import logo from '../assets/investment-calculator-logo.png'

export default function Header() {
    return (
        <header id="header">
            <img src={logo} alt="Investment Calculator" className="header--image" />
            <h1 className="header--title">Investment Calculator</h1>
        </header>
    )
}