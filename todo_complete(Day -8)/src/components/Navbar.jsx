import Logo from "../assets/react.svg"

const Navbar = ({ todos }) => {


    return (
        <nav>
            <img className="logo" src={Logo} alt="" />
            <h1>Total : {todos.length}</h1>
        </nav>
    )
}


export default Navbar