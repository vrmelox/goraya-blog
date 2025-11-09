import { useState } from "react"
import { articles } from "../data/articles"
import { Link } from 'react-router-dom'
import { categories } from "../data/categories"
import { FormatArticles } from "../components/FormatArticles"
import { PopularBlogPost } from "../components/PopularBlogPost"

export const Home = () => {
  const [articlenbr, setArticles] = useState(3);
  const [isLoading, setisLoading] = useState(false);
  const articleun = articles[articles.length - 1]
  const articledeux = articles[articles.length - 2]
  const articletrois = articles[articles.length - 3]
  const newarticles = articles.slice(0, articlenbr)
  const handleLoadMore = () => {
    setisLoading(true);
    setTimeout(() => {
      setArticles(prev => prev + 3);
      setisLoading(false);
    }, 2000)
  };
  const popularsBlogPosts = [...articles].sort((a, b) => b.views - a.views)
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-8xl mx-auto">
        <section className="flex gap-6">
          
          {/* Article principal */}
          <Link to={`articles/${(articleun.title.replace(',', ''))}`}
            className="cursor-pointer w-2/3 h-150 bg-center bg-cover rounded-2xl shadow-2xl overflow-hidden group transition-transform duration-300 hover:scale-[1.02]"
            style={{ backgroundImage: `url(${articleun.image})` }}
          >
            <div className="bg-linear-to-t from-black/70 via-black/30 to-transparent w-full h-full flex flex-col justify-end p-8 group-hover:from-black/80 transition-all duration-300">
              <span className="inline-block px-4 py-1 bg-[#07BB9C] backdrop-blur-sm rounded-full text-gray-800 text-sm font-medium mb-3 w-fit">
                {articleun.categories}
              </span>
              <h1 className="text-white text-4xl font-bold leading-tight mb-3 drop-shadow-lg">
                {articleun.title}
              </h1>
              <p className="text-gray-200 text-base line-clamp-2 mb-4">
                {articleun.excerpt}
              </p>
              <div className="flex items-center text-white/80 text-sm">
                <span>{articleun.date}</span>
              </div>
            </div>
          </Link>
          
          {/* Articles secondaires */}
          <div className="w-1/3 flex flex-col gap-6">
            
            {/* Article 2 */}
            <div className=" cursor-pointer bg-white h-72 flex rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div 
                className="w-3/2 h-full bg-center bg-cover relative" 
                style={{ backgroundImage: `url(${articledeux.image})` }}
              >
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-[#07BB9C] backdrop-blur-sm rounded-full text-gray-800 text-xs font-semibold">
                    {articledeux.categories}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between">
                <h2 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-blue-600 transition-colors ">
                  {articledeux.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {articledeux.excerpt}
                </p>
                <div className="mt-3 text-xs text-gray-500">
                  {articledeux.date}
                </div>
              </div>
            </div>
            
            {/* Article 3 */}
            <div className="cursor-pointer bg-white h-72 flex rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div 
                className="w-3/2 h-full bg-center bg-cover relative" 
                style={{ backgroundImage: `url(${articletrois.image})` }}
              >
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-[#07BB9C] backdrop-blur-sm rounded-full text-gray-800 text-xs font-semibold">
                    {articletrois.categories}
                  </span>
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between">
                <h2 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-blue-600 transition-colors ">
                  {articletrois.title}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {articletrois.excerpt}
                </p>
                <div className="mt-3 text-xs text-gray-500">
                  {articletrois.date}
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* Les articles populaires */}
        <h1 className="text-gray-950 text-6xl text-center rounded-2xl font-bold mt-12">Les articles populaires</h1>
        <section className="populars-posts flex flex-row mt-10">
          {
            popularsBlogPosts.slice(0,3).map((elem) => (
              <div key={elem.id} className="p-8 w-1/3 h-[500px]">
                <PopularBlogPost article={elem}/>
              </div>
            ))
          }
        </section>
        {/*Les derniers articles */}
        <h1 className="text-gray-950 text-6xl text-center rounded-2xl font-bold mt-12">Les derniers articles</h1>
      </div>
        <section className="articles mt-15">
          <div className="flex flex-wrap justify-between">
            {[...newarticles].reverse().map((elem) => (
              <div key={elem.id} className="p-6 w-full md:w-1/2 lg:w-1/3 flex">
                <FormatArticles article={elem} />
              </div>
            ))}
          </div>
        </section>
        <section className="flex justify-center">
        <button disabled={isLoading} className="bg-linear-to-r from-violet-600 to-purple-600 py-4 px-10 text-xl font-bold rounded-full shadow-lg hover:shadow-violet-500/50 hover:scale-105 transition-all duration-300 cursor-pointer" type="button" onClick={() => handleLoadMore()}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⏳</span>
                Chargement en cours
              </span>
            ) : "Load"}        
      </button>
    </section>
    </div>
  )
}