import { categories } from "./categories";

export const articles = [
    {
    id: 2,
    categories: "Intelligence artificielle",
    date: "2025-10-03",
    image: "/ia-raison.jpg",
    views: 120,
    excerpt: "L’intelligence artificielle répond avec assurance, parfois avec brio. Mais derrière chaque mot, ce n’est pas une pensée qui agit : c’est une prédiction.",
    title: "L’IA répond, mais ne raisonne pas",
    description: "L’illusion est parfaite. On lui parle, elle répond. Elle semble comprendre, parfois même anticiper nos pensées. Pourtant, derrière l’apparente clarté de ses mots, il n’y a ni intention, ni conscience, ni volonté de vérité.\
        \
        L’intelligence artificielle, telle que nous la concevons aujourd’hui, ne raisonne pas : elle calcule. Là où l’esprit humain bâtit du sens à partir de la mémoire, de l’expérience et du doute, la machine ne fait qu’évaluer la probabilité qu’un mot en suive un autre. Son univers est celui des corrélations, non des causes. Elle n’a pas d’« idée » — seulement des structures statistiques.\
        \
        L’humain pense parce qu’il doute, parce qu’il éprouve le monde et s’y heurte. Il forge des hypothèses, les confronte à la réalité, et, parfois, se trompe. La machine, elle, ne se trompe jamais vraiment : elle converge. Son erreur n’est pas vécue, seulement mesurée.\
        \
        Ainsi, quand elle répond, elle n’exprime rien : elle restitue des échos de discours humains, recomposés à la vitesse de la lumière. Ce n’est pas une parole qui vient d’un être, mais un miroir savant qui reflète les milliards de phrases qu’on lui a apprises.\
        \
        Peut-être, un jour, l’IA saura raisonner — non plus comme un calcul, mais comme une présence capable de s’interroger sur elle-même. Mais pour l’heure, elle ne sait pas pourquoi elle dit ce qu’elle dit. Et c’est précisément là que réside la frontière entre la réponse et la pensée."
    },
    {
    id: 3,
    categories: "Développement web",
    date: "2025-10-13",
    image: "/dev-ia-era.jpg",
    views: 10,
    excerpt: "L’intelligence artificielle redéfinit la manière de concevoir, coder et maintenir le web. Le développeur n’est plus seulement un technicien : il devient stratège de l’automatisation.",
    title: "Le développement web à l’ère de l’IA",
    description: "L’intelligence artificielle modifie profondément le développement web. Les outils d’assistance au code, comme GitHub Copilot ou ChatGPT, accélèrent la production et réduisent les tâches répétitives. Le développeur peut désormais se concentrer sur la logique métier, la conception et la cohérence d’ensemble plutôt que sur la simple syntaxe.\
        \
        Les générateurs d’interfaces, les assistants de documentation et les algorithmes d’optimisation de performance changent la nature même du travail : on passe d’une écriture manuelle du code à une supervision intelligente des processus. Le défi n’est plus d’écrire, mais de comprendre, vérifier et ajuster les propositions faites par la machine.\
        \
        Dans le même temps, les standards du web continuent d’évoluer. L’IA s’intègre aux API, personnalise les interfaces et anticipe le comportement des utilisateurs. L’expérience devient adaptative, presque prédictive.\
        \
        Le rôle du développeur n’est donc pas appelé à disparaître, mais à se transformer. L’avenir du web appartiendra à ceux qui sauront dialoguer avec les outils d’intelligence artificielle sans en perdre la maîtrise. Car coder, demain, signifiera avant tout penser avec la machine — et non à sa place."
    },
    {
    id: 4,
    categories: "Gaming",
    date: "2025-11-23",
    views: 140,
    image: "/gaming-browser.jpg",
    excerpt: "Les navigateurs web deviennent des plateformes de jeu à part entière, capables de rivaliser avec certaines consoles grâce aux technologies modernes et au cloud.",
    title: "Les navigateurs web : la prochaine génération de console ?",
    description: "Les navigateurs modernes ont considérablement évolué et supportent désormais des technologies graphiques et interactives avancées, comme WebGL, WebGPU et WebAssembly. Ces outils permettent d’exécuter des jeux directement dans le navigateur avec une performance proche de celle des consoles classiques.\
        \
        Au-delà de la technique, les navigateurs offrent un avantage majeur : l’accessibilité. Les joueurs n’ont plus besoin d’installer des jeux lourds ou de posséder une console dédiée. Avec un simple navigateur, sur PC, mobile ou tablette, on peut accéder à des titres variés, parfois même AAA via des services de cloud gaming comme GeForce Now ou Stadia.\
        \
        Cependant, il existe encore des limites. Les performances restent légèrement inférieures aux consoles haut de gamme pour les jeux les plus exigeants. La latence peut être un problème pour le streaming, et certaines expériences immersives sont moins fluides qu’avec du matériel dédié.\
        \
        Néanmoins, les navigateurs web représentent une alternative sérieuse et flexible. Ils rapprochent le jeu de l’instantanéité, offrent une compatibilité multiplateforme et s’inscrivent dans une tendance où la frontière entre PC, mobile et console s’efface progressivement."
    },
    {
    id: 5,
    categories: "IA Appliquée",
    date: "2025-10-03",
    views: 1200,
    image: "/ia-appliquee.jpg",
    excerpt: "L’IA appliquée transforme les données en solutions concrètes, allant bien au-delà des créations génératives pour répondre à des besoins réels et mesurables.",
    title: "Au-delà de l’IA générative : l’impact réel de l’IA appliquée",
    description: "Si l’IA générative attire l’attention par sa capacité à créer du texte, des images ou de la musique, l’IA appliquée se concentre sur des résultats concrets et opérationnels. Elle analyse, optimise et automatise des processus dans des domaines aussi variés que la santé, la finance, la logistique ou la cybersécurité.\
        \
        L’IA appliquée utilise des modèles prédictifs, des systèmes de recommandation et des algorithmes d’optimisation pour transformer des données brutes en décisions exploitables. Contrairement à l’IA générative, qui produit du contenu sans objectif pratique immédiat, elle vise l’efficacité, la précision et la résolution de problèmes réels.\
        \
        Les entreprises et institutions qui adoptent l’IA appliquée peuvent améliorer leur productivité, réduire les coûts et anticiper des situations complexes. Par exemple, elle permet de prévoir des pannes dans des systèmes industriels, d’optimiser les chaînes logistiques ou de détecter des fraudes financières avant qu’elles ne surviennent.\
        \
        En résumé, l’IA appliquée ne se contente pas de créer : elle **résout**, elle **améliore** et elle **automatise**. Son impact réel dépasse la simple innovation esthétique pour répondre à des besoins opérationnels et stratégiques tangibles."
    },
    {
    id: 6,
    categories: "Quantique",
    date: "2025-11-01",
    views: 1114,
    image: "/it-quantique.jpg",
    excerpt: "L’informatique quantique promet des performances inédites, mais soulève aussi des questions de sécurité et d’éthique.",
    title: "L’informatique quantique : innovations, promesses et risques",
    description: "L’informatique quantique repose sur des qubits capables d’exploiter la superposition et l’intrication, permettant de traiter simultanément un nombre immense de possibilités. Cette approche révolutionne le calcul en offrant des performances inaccessibles aux ordinateurs classiques pour certains types de problèmes.\
        \
        Les applications potentielles sont vastes : simulation de molécules pour la médecine et les matériaux, optimisation de chaînes logistiques complexes, accélération de l’intelligence artificielle et résolution de problèmes cryptographiques. En pratique, cela pourrait conduire à des innovations majeures dans la santé, l’industrie et la recherche scientifique.\
        \
        Cependant, ces avancées s’accompagnent de risques. La puissance des ordinateurs quantiques pourrait briser les systèmes de cryptographie actuels, menaçant la sécurité des données sensibles. De plus, l’exploitation de ces technologies nécessite une maîtrise complexe, et des erreurs ou des manipulations inappropriées pourraient avoir des conséquences significatives.\
        \
        L’informatique quantique est donc à la fois une opportunité et un défi. Elle promet de transformer le monde numérique et scientifique, mais son déploiement doit être encadré par la recherche, la réglementation et des stratégies de sécurité robustes pour éviter des dérives potentielles."
    },
    {
    id: 7,
    categories: "Xchappes",
    date: "2025-11-02",
    views: 180,
    image: "/tech-xchappes.jpg",
    excerpt: "Xchappes explore les technologies et phénomènes que l’homme peine encore à maîtriser, et les enjeux qu’ils posent pour la société.",
    title: "Xchappes : quand la technologie échappe au contrôle humain",
    description: "La catégorie Xchappes se concentre sur les domaines où l’innovation technologique progresse plus vite que notre capacité à en maîtriser les conséquences. Cela inclut des phénomènes comme l’intelligence artificielle autonome, la manipulation génétique, les systèmes financiers automatisés ou même les réseaux de données massifs difficiles à réguler.\
        \
        Ces technologies offrent des possibilités inédites, mais elles comportent aussi des risques importants : décisions automatisées non anticipées, vulnérabilités aux cyberattaques, impact environnemental ou dérives éthiques. L’homme se trouve parfois en situation d’observer des systèmes dont le fonctionnement exact lui échappe ou dépasse sa capacité de contrôle direct.\
        \
        L’objectif d’étudier ces Xchappes est double : comprendre les limites actuelles de notre maîtrise, et développer des stratégies de régulation, de surveillance ou de sécurité pour minimiser les effets indésirables. C’est une démarche essentielle pour assurer que l’innovation reste au service de l’humain, et non le contraire."
    },
    {
    id: 1,
    categories: "World building",
    date: "2025-11-03",
    image: "/goraya.jpg",
    views: 101,
    excerpt: "Au pays Champasoul, les lettres et les sciences font foi et ont droit d'exister. Car au-delà du tombeau, nul plaisir ne demeure et toute science s'évanouit.",
    title: "Le Goraya, ville d'érudits",
    description: "Les ténèbres commençaient à installer leur domination sur la ville d'érudits.\
        L'imposant édifice qui servait de lieu de rencontres et d'éruditions avait déjà\
        allumé ses lampions reconnaissables au nombre de millions : c'était déjà l'heure de\
        regagner leur demeure, pour ceux qui y avaient élu domicile la journée durant. Pour\
        les autres, architectes d'autres sciences le jour, le Goraya devenait reposée où hommes\
        et femmes conversaient de concert avec la nuit et le calme qu'elle pouvait apporter.\
        \
        Au firmament, la lune et ses petites prenaient place sur le plateau divin. Tel le protagoniste,\
        la reine des nuits semblaient faire des cents pas ou, peut-être, serait-ce les nuages qui bougeaint.\
        Une chose est certaine, les cieux étaient en mouvements : on eût dit que la pluie de la fin du onzième\
        mois s'annonçait à Wirodor, majestueuse cité aux pieds des impressionnants monts Whigourdens du pays Champasoul.\
        "
}
]