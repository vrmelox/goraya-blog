import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowRight } from "@fortawesome/free-solid-svg-icons"

export const FormatArticles = ({ article }) => {
  return (
    <section className="bg-white text-gray-900 border border-gray-200 rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={article.image}
        alt={`Image de l'article ${article.title}`}
        className="w-full h-64 object-cover"
      />

      <div className="p-6 flex flex-col gap-3">
        <div className="text-sm text-gray-500">
          <span className="font-semibold text-black">Goraya.</span> {article.date}
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold leading-tight">{article.title}</h2>
          <FontAwesomeIcon
            icon={faArrowRight}
            size="lg"
            className="text-black transition-transform duration-300 rotate-340"
          />
        </div>

        <p className="text-gray-700 leading-relaxed">{article.excerpt}</p>

        <div className="flex flex-wrap gap-2 mt-2">
            <span
              className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
            >
              {article.categories}
            </span>
        </div>
      </div>
    </section>
  )
}
