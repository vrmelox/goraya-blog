import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { articles } from "../data/articles"

export const FormatArticles = ({article}) => {
    return (
        <section className="">
            <img src={article.image} alt="image de l'article" className="" />
            <div className="">
                Goraya.{article.date}
            </div>
            <div className="">
                <h2 className="">{article.title}</h2>
                <FontAwesomeIcon
                    icon={['fas', 'arrow-right']}
                    size="lg"
                    color="black"
                    style={{ transform: 'rotate(30deg)' }}
                />
            </div>
            <p className="">{article.excerpt}</p>
            <div className="">{article.categories}</div>
        </section>
    )
}