import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from "react"

export const Login = () => {
        const [formData, setFormData] = useState({
            name: "",
            email: "",
            password: "",
        })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Form submitted:", formData)
    }

    return (
        <div className="flex min-h-screen">
            <section className="flex flex-col justify-center items-center w-1/2 bg-linear-to-b from-[#0f172a] to-[#1e293b] p-12">
                <img src="/logo.svg" alt="logo du Goraya" className="w-24 mb-8"/>
                <h2 className="text-3xl font-bold text-zinc-100">Connectez-vous à votre compte</h2>
                <section className="mt-8">
                    <FontAwesomeIcon 
                        icon={['fab', 'facebook']}
                        size="3x"           // xs, sm, lg, 2x, 3x, 5x, 10x
                        color="#1877F2"     // Couleur
                        className=""     // Classes Tailwind
                    />
                    <FontAwesomeIcon 
                        icon={['fab', 'google']}
                        size="3x"           // xs, sm, lg, 2x, 3x, 5x, 10x
                        color="#1877F2"     // Couleur
                        className=""     // Classes Tailwind
                    />
                </section>
                <p className="mt-5">Ou utiliser votre adresse email</p>
                <form
                onSubmit={handleSubmit}
                className=" p-6 rounded shadow-md w-96 mx-auto mt-10"
                >
                    {/* <input
                        type="text"
                        name="name"
                        placeholder="Nom"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-2 mb-3 border rounded"
                    /> */}

                    <div className=" flex items-center w-full p-2 mb-3 border rounded ">
                        <FontAwesomeIcon 
                        icon={['fas', 'envelope']}
                        size="lg"           // xs, sm, lg, 2x, 3x, 5x, 10x
                        color="#FFD743"     // Couleur
                        className=""     // Classes Tailwind
                    />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="focus:outline-none"
                        />
                    </div>

                    <div className=" flex items-center w-full p-2 mb-3 border rounded ">
                        <FontAwesomeIcon 
                        icon={['fas', 'lock']}
                        size="lg"           // xs, sm, lg, 2x, 3x, 5x, 10x
                        color="#FFD743"     // Couleur
                        className=""     // Classes Tailwind
                    />
                        <input
                            type="password"
                            name="password"
                            placeholder="Mot de passe"
                            value={formData.password}
                            onChange={handleChange}
                            className="focus:outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 cursor-pointer text-white py-3 rounded hover:bg-blue-700"
                    >
                        S’inscrire
                    </button>
                </form>
            </section>
            <section className="w-1/2">
            </section>
        </div>
    )
}