import { Link } from "react-router"


const NotFound = () => {
    return (
        <>
            <h2>Pagina Non trovata</h2>
            <Link to={'/'} className="btn btn-success mt-3 px-5">Torna alla home</Link>
        </>
    )
}

export default NotFound