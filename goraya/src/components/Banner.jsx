import { Link } from 'react-router-dom'
import { categories } from "../data/categories"

export const Banner = () => {
    return (
        <div className="flex flex-row justify-between items-center w-full gap-2 py-4 px-6">
            <section className="flex items-center gap-3 text-4xl">
                <Link to="/" className="flex items-center gap-3 border-2">
                    <div>💡</div>
                    <div className="font-bold text-zinc-100">Goraya</div>
                </Link>
            </section>
            <section className="flex gap-6 text-xl text-zinc-300">
                {
                    categories.map((categorie) => (
                        <Link 
                            to={categorie.path}
                            className="hover:text-purple-400 cursor-pointer transition-colors" 
                            key={categorie.id}
                        >
                            {categorie.name}
                        </Link>
                    ))
                }
            </section>
            <section className="flex gap-2">
                <Link to="/login">
                    <button className="cursor-pointer bg-purple-500 hover:bg-purple-400 text-white px-6 py-2 rounded-lg font-semibold transition-all">
                        Login
                    </button>
                </Link>
                <Link to="/register">
                    <button className="cursor-pointer border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white px-6 py-2 rounded-lg font-semibold transition-all">
                        Register
                    </button>
                </Link>
            </section>
        </div>
    )
}