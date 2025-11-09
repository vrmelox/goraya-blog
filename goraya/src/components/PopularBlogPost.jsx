import { Link } from "react-router-dom"

export const PopularBlogPost = ({article}) => {
    return (
          <Link to={`articles/${(article.title.replace(',', ''))}`}
            className="cursor-pointer bg-center bg-cover w-full h-full block rounded-2xl  shadow-2xl overflow-hidden group transition-transform duration-300 hover:scale-[1.02]"
            style={{ backgroundImage: `url(${article.image})` }} 
          >
            {console.log(article.image)}
            <div className="bg-linear-to-t from-black/70 via-black/30 to-transparent w-full h-full flex flex-col justify-end p-8 group-hover:from-black/80 transition-all duration-300">
              <span className="inline-block px-4 py-1 bg-[#07BB9C] backdrop-blur-sm rounded-full text-gray-800 text-sm font-medium mb-3 w-fit">
                {article.categories}
              </span>
              <h1 className="text-white text-2xl font-bold leading-tight mb-3 drop-shadow-lg">
                {article.title}
              </h1>
              <p className="text-gray-200 text-base line-clamp-2 mb-4">
                {article.excerpt}
              </p>
              <div className="flex items-center text-white/80 text-sm">
                <span>{article.date}</span>
              </div>
            </div>
          </Link>
    )
}