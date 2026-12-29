let lien = '/portfolio/img/projects/';
export const projects = [
    {
        id: "alternance",
        title: "Alternance à Nudibranches Technologies ",
        date: "2025-12",
        dateLabel: "Décembre 2025 - Août 2026",
        description: "Alternance à Nudibranches Technologies, en développement full-stack.",
        type: "Alternance",
        images: {
            logo : `${lien}nudibranches/logo.png`,
            preuves: [
            ]
        },
        liens: {
        },
        content: (
            <div>
                <h1 className="text-2xl font-bold text-[#9c391b] mb-6 tracking-wide text-center">
                    Nudibranches Technologies — Alternance en développement fullstack & IA
                </h1>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
                    <span className="text-[rgba(89,0,0,1)] text-sm italic">Entreprise spécialisée en IA, DevOps et Cloud souverain — Montpellier</span>
                    <span className="bg-[#9c391b]/20 text-[#9c391b] font-semibold px-3 py-1 rounded-full text-xs">Alternance</span>
                </div>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Dans le cadre de mon alternance chez <span className="font-semibold text-[#9c391b]">Nudibranches Technologies</span>, j&apos;ai eu l&apos;opportunité de contribuer à plusieurs projets concrets à forte dimension technique et IA. Cette expérience m&apos;a permis de monter en compétences en développement fullstack, de m&apos;impliquer dans des produits en cours de construction, et de mener en autonomie un projet de recherche et développement.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Projet Abyssens — Chatbot intelligent d&apos;interrogation de bases de données
                </h2>
                <p className="mb-4 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    <span className="font-semibold text-[#9c391b]">Abyssens</span> est un chatbot en ligne permettant aux utilisateurs d&apos;interroger facilement une base de données de leur choix en langage naturel, supprimant ainsi la nécessité de maîtriser des requêtes techniques. L&apos;objectif principal est le <span className="font-semibold text-[rgba(89,0,0,1)]">gain de temps</span> et l&apos;accessibilité de la donnée pour tous les profils.
                </p>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Formulaire d&apos;avis sur les réponses IA</span> : Développement et intégration d&apos;un formulaire permettant aux utilisateurs d&apos;évaluer la pertinence des réponses générées par l&apos;IA, contribuant ainsi à l&apos;amélioration continue du modèle.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Personnalisation de l&apos;onboarding</span> : Conception et développement de fonctionnalités permettant d&apos;adapter le parcours d&apos;intégration des nouveaux utilisateurs, pour une prise en main plus fluide et personnalisée de l&apos;application.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Projet Pro-Archives — Gestion de copropriété pour syndics
                </h2>
                <p className="mb-4 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    <span className="font-semibold text-[#9c391b]">Pro-Archives</span> est une application dédiée à la gestion de copropriété à destination des syndics. Elle intègre notamment une fonctionnalité d&apos;IA capable de <span className="font-semibold text-[rgba(89,0,0,1)]">trier automatiquement des fichiers</span> en se basant sur leur nom et le contenu des documents, simplifiant ainsi la gestion documentaire au quotidien.
                </p>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Développement fullstack</span> : Contribution à plusieurs fonctionnalités de l&apos;application, en intervenant aussi bien sur la partie frontend que backend.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Ajout du versioning</span> : Mise en place d&apos;un système de gestion de versions au sein de l&apos;application, permettant un meilleur suivi des évolutions et une traçabilité accrue des documents et des modifications.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Projet QA-Copilot — POC mené en autonomie
                </h2>
                <p className="mb-4 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    En parallèle de mes contributions aux projets existants, j&apos;ai pris en charge de manière <span className="font-semibold text-[rgba(89,0,0,1)]">totalement autonome</span> le développement d&apos;un POC pour le projet <span className="font-semibold text-[#9c391b]">QA-Copilot</span>. Ce projet vise à automatiser les tests de qualité du frontend d&apos;applications web grâce à une intelligence artificielle, réduisant ainsi le temps et les efforts liés aux campagnes de tests manuels.
                </p>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">ADRs (Architecture Decision Records)</span> : Rédaction des décisions d&apos;architecture prises tout au long du projet, permettant de documenter et justifier les choix techniques effectués.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">PRD (Product Requirements Document)</span> : Formalisation des exigences produit, définissant les objectifs, les fonctionnalités attendues et les critères de succès du projet.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Diagramme d&apos;architecture</span> : Conception d&apos;un schéma d&apos;architecture illustrant les composants du système, leurs interactions et les flux de données.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">MVP en cours</span> : Développement d&apos;un premier produit minimum viable prévu pour la fin du mois de mai, constituant une première version fonctionnelle du copilote de QA.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Compétences développées
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Techniques</span> : Développement fullstack sur des applications en production, intégration de fonctionnalités IA, gestion de versions, conception d&apos;architectures logicielles.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Documentation & cadrage</span> : Rédaction d&apos;ADRs, de PRD et de diagrammes d&apos;architecture, approche structurée de la conception produit.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Autonomie & initiative</span> : Pilotage en solo d&apos;un projet de R&D de bout en bout, de la conception à la livraison du MVP.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Bilan
                </h2>
                <p className="text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Cette alternance chez Nudibranches Technologies m&apos;a permis de m&apos;immerger dans un environnement professionnel dynamique et innovant, au cœur de problématiques liées à l&apos;IA et au cloud souverain. En contribuant à des projets variés et en prenant en charge un POC de manière autonome, j&apos;ai développé aussi bien mes compétences techniques que ma capacité à structurer une réflexion produit et à m&apos;adapter aux exigences du monde professionnel.
                </p>
            </div>
        ),
        skills_overview: ["2","3","4","5"],
        skills: [
            {
                idSkill: "2",
                idSubSkill: "traduction",
                level: 3,
                justification: "Sur le projet QA-Copilot, j'ai conçu l'architecture technique du POC en choisissant les technologies et les patterns adaptés au contexte d'un outil de QA automatisé par IA. Ces choix ont été formalisés dans des ADRs et un diagramme d'architecture, traduisant le modèle en une architecture cohérente constituant une base solide pour le MVP."
            },
            {
                idSkill: "3",
                idSubSkill: "prototype",
                level: 3,
                justification: "J'ai contribué à faire évoluer les applications Abyssens et Pro-Archives en y intégrant de nouvelles fonctionnalités (formulaire d'avis sur les réponses IA, personnalisation de l'onboarding, ajout d'un système de versioning). Ces développements fullstack ont nécessité de comprendre le fonctionnement existant de chaque application pour prototyper et intégrer les évolutions de manière cohérente et non régressive."
            },
            {
                idSkill: "3",
                idSubSkill: "integration",
                level: 3,
                justification: "Les fonctionnalités développées sur Abyssens et Pro-Archives ont été intégrées et livrées dans des environnements de production actifs, utilisés par de vrais clients. Cela m'a confrontée aux exigences d'une recette et d'une mise en production réelles : stabilité, compatibilité et rigueur dans les livraisons."
            },
            {
                idSkill: "5",
                idSubSkill: "cadrage",
                level: 2,
                justification: "Les projets Abyssens et Pro-Archives répondent à des enjeux concrets pour l'organisation et ses utilisateurs (gain de temps d'accès à l'information pour Abyssens, optimisation de la gestion documentaire pour les syndics sur Pro-Archives). J'ai pu mesurer l'alignement de ces solutions aux enjeux métiers et comprendre la valeur ajoutée réelle de l'IA dans ces contextes."
            },
            {
                idSkill: "4",
                idSubSkill: "tactique",
                level: 2,
                justification: "Pro-Archives s'intègre directement dans le système d'information de syndics de copropriété (gestion documentaire, tri automatisé par IA). J'ai veillé à ce que les fonctionnalités développées prennent en compte l'organisation cible, ses flux de données et ses contraintes, pour favoriser une intégration cohérente aux usages existants."
            },
            {
                idSkill: "4",
                idSubSkill: "evolution",
                level: 2,
                justification: "Le développement du versioning sur Pro-Archives et la personnalisation de l'onboarding sur Abyssens illustrent l'adaptation continue du système d'information à l'évolution des besoins utilisateurs, en tenant compte des contraintes techniques et fonctionnelles de chaque application."
            },
            {
                idSkill: "2",
                idSubSkill: "solutions",
                level: 3,
                justification: "Évoluant dans un environnement centré sur l'IA et le cloud souverain, j'ai mené une veille technologique active (LLMs, architectures cloud-native, outils de QA automatisés). Cette veille a directement nourri le choix des solutions techniques et la conception du POC QA-Copilot."
            },
            {
                idSkill: "5",
                idSubSkill: "suivi",
                level: 3,
                justification: "En pilotant seule le projet QA-Copilot de bout en bout (rédaction du PRD et des ADRs, conception de l'architecture, développement du MVP), j'ai assuré le suivi du projet, structuré les étapes, anticipé les risques et livré des livrables clairs et exploitables."
            }
        ]

    },
    {
        id : "gopetsit",
        title: "GoPetSit",
        date: "2025-01",
        dateLabel: "Janvier - Juillet 2025",
        description: "Le projet GoPetSit, réalisé en parallèle de mes études sur une période de cinq mois, consistait " +
            "en la création d'un site web pour une start-up de petsitting. Ce projet rémunéré a été une expérience enrichissante qui " +
            "m'a permis de développer des compétences techniques et de gestion de projet, tout en apprenant à jongler " +
            "entre travail, vie personnelle et études.",
        type : "Projet",
        images : {
            logo : `${lien}gopetsit/logo.svg`,
            preuves : [
                `${lien}gopetsit/img1.png`,
                `${lien}gopetsit/img2.png`,
            ]
        },
        disclaimer: "Étant donné le contexte de la réalisation de ce projet, je ne peux pas donner de code source.",
        liens : {
            depo: "https://gopetsit.com/",
        },
        content: (
            <div>
                <h1 className="text-2xl font-bold text-[#9c391b] mb-6 tracking-wide text-center">
                    GoPetSit — Développement d’un site web pour une start-up
                </h1>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
                    <span className="text-[rgba(89,0,0,1)] text-sm italic">Durée : 5 mois (en parallèle de mes études)</span>
                    <span className="bg-[#9c391b]/20 text-[#9c391b] font-semibold px-3 py-1 rounded-full text-xs">Projet rémunéré</span>
                </div>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Le projet GoPetSit consistait en la création d’un site web pour une start-up. Cette expérience, à la fois technique et humaine, m’a permis de développer des compétences solides en développement web, en gestion de projet et en travail d’équipe, tout en apprenant à concilier études, travail et vie personnelle.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Réalisation technique
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Technologies utilisées</span> : Le site a été développé avec le framework <span className="font-semibold text-[rgba(89,0,0,1)]">Symfony</span>, associé à <span className="font-semibold text-[rgba(89,0,0,1)]">Tailwind CSS</span> et <span className="font-semibold text-[rgba(89,0,0,1)]">JavaScript</span> pour le design et l’interactivité. J’ai également intégré des plugins pour la recherche d’adresses et l’affichage de cartes. La base de données repose sur <span className="font-semibold text-[rgba(89,0,0,1)]">MariaDB</span>.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Architecture et sécurité</span> : J’ai conçu l’architecture technique du projet, veillant à la modularité et à la sécurité des services et des données.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Applications communicantes</span> : Le projet incluait le développement d’applications interconnectées, adaptées aux besoins spécifiques de l’entreprise.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Gestion de projet
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>Défini et formalisé les besoins du client via un cahier des charges précis.</li>
                    <li>Coordonné une équipe de six étudiants, en mettant en place une démarche de suivi agile pour garantir la qualité et le respect des délais.</li>
                    <li>Utilisé des outils de gestion pour assurer la traçabilité et l’efficacité du développement.</li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Compétences développées
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Techniques</span> : Maîtrise de <span className="font-semibold text-[rgba(89,0,0,1)]">Symfony</span>, <span className="font-semibold text-[rgba(89,0,0,1)]">Tailwind CSS</span>, <span className="font-semibold text-[rgba(89,0,0,1)]">JavaScript</span>, intégration de services tiers, conception de bases de données (<span className="font-semibold text-[rgba(89,0,0,1)]">MariaDB</span>).
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Gestion</span> : Approche client, rédaction fonctionnelle, gestion d’équipe et planification.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Collaboratives</span> : Communication, répartition des rôles, travail en équipe pluridisciplinaire.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Bilan
                </h2>
                <p className="text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    GoPetSit a été une expérience extrêmement formatrice, me permettant de gagner en autonomie, en rigueur et en adaptabilité. Ce projet m’a également sensibilisée à l’ergonomie et à l’accessibilité, tout en me confrontant à des méthodologies de travail proches du milieu professionnel.
                </p>
            </div>

        ),
        skills_overview: ["1","2","3","4","5"],
        skills: [
            {
                idSkill: "1",
                idSubSkill: "specifications",
                level: 3,
                justification: "Pour le projet GoPetSit, j'ai recueilli et formalisé les besoins du client afin de produire un cahier des charges structuré, spécifiant les exigences fonctionnelles, techniques et non fonctionnelles. Ce travail a nécessité une analyse précise des contraintes et une communication régulière avec la cliente pour valider le périmètre."
            },
            {
                idSkill: "3",
                idSubSkill: "integration",
                level: 3,
                justification: "J'ai mis en place une stratégie de vérification de la qualité intégrant des tests unitaires, d'intégration et système, complétée par des tests utilisateurs. Cette démarche de recette a permis de valider la conformité de l'application (ergonomie, accessibilité) avant sa mise à disposition."
            },
            {
                idSkill: "2",
                idSubSkill: "solutions",
                level: 3,
                justification: "J'ai choisi et formalisé les solutions techniques du projet (Symfony MVC, MariaDB, Tailwind CSS, JavaScript, plugins tiers) à partir des besoins identifiés, en veillant à leur cohérence avec les contraintes du produit et du contexte de la start-up."
            },
            {
                idSkill: "2",
                idSubSkill: "modeles",
                level: 2,
                justification: "J'ai conçu le modèle de données du système (schéma relationnel/MLD sous MariaDB) en identifiant les entités et leurs relations (utilisateurs, annonces, réservations), afin d'exprimer la structure du SI de façon cohérente avec les besoins métier."
            },
            {
                idSkill: "3",
                idSubSkill: "prototype",
                level: 3,
                justification: "J'ai concrétisé la solution en développant le site GoPetSit avec Symfony, en réalisant les fonctionnalités attendues (recherche, cartes, formulaires) et en prototypant/ajustant les briques logicielles en fonction des retours client."
            },
            {
                idSkill: "4",
                idSubSkill: "deploiement",
                level: 3,
                justification: "J'ai déployé le site GoPetSit en production (configuration serveur, nom de domaine, mise en ligne), rendant la solution opérationnelle et accessible aux utilisateurs finaux."
            },
            {
                idSkill: "4",
                idSubSkill: "evolution",
                level: 2,
                justification: "Après la mise en ligne, j'ai fait évoluer le système d'information en fonction des retours du client, en ajustant les fonctionnalités et la configuration pour maintenir l'adéquation de la solution aux usages."
            },
            {
                idSkill: "5",
                idSubSkill: "cadrage",
                level: 3,
                justification: "J'ai cadré le projet en évaluant les ressources disponibles, les contraintes budgétaires, humaines et techniques, afin de définir un périmètre réaliste et un objectif aligné avec les enjeux de la start-up."
            },
            {
                idSkill: "5",
                idSubSkill: "elaboration",
                level: 3,
                justification: "J'ai élaboré l'organisation du projet (répartition des rôles dans une équipe de six étudiants, planification) et mis en place un mode de collaboration adapté pour coordonner le développement jusqu'à la livraison."
            },
            {
                idSkill: "1",
                idSubSkill: "modelisation",
                level: 2,
                justification: "J'ai analysé le contexte et modélisé les besoins métier de la start-up (processus de mise en relation, réservation, gestion des profils) pour établir les exigences fonctionnelles générales guidant la conception du site."
            },
            {
                idSkill: "4",
                idSubSkill: "tactique",
                level: 2,
                justification: "J'ai accompagné la cliente dans la transformation de ses usages numériques en expliquant les choix techniques, les possibilités d'évolution et les impacts du site sur son activité, afin de favoriser l'appropriation de l'outil."
            },
            {
                idSkill: "5",
                idSubSkill: "suivi",
                level: 3,
                justification: "J'ai assuré le suivi du projet sur 5 mois avec des points réguliers et des ajustements de priorités, garantissant le respect des objectifs, des délais et la livraison d'une solution conforme aux attentes."
            }
        ]
    },
    {
        id : "ctfz",
        title: "CTF+Z",
        date: "2025-09",
        dateLabel: "Septembre 2025 - Décembre 2025",
        description: "Le projet CTF+Z, réalisé dans le cadre de la deuxième année de BUT Informatique, consistait en " +
            "la création d'un site web de \"Capture The Flag\" (CTF) et le développement de divers défis pour gagner " +
            "des flags. Ce projet, mené sur une période de trois mois en utilisant la méthodologie SCRUM, a été une " +
            "expérience enrichissante tant sur le plan technique que personnel.",
        type : "Projet Académique",
        images : {
            logo : `${lien}ctfz/logo.png`,
            preuves : [
                `${lien}ctfz/img1.png`,
                `${lien}ctfz/img2.png`,
                `${lien}ctfz/img3.png`,
                `${lien}ctfz/img4.png`,
                `${lien}ctfz/img5.png`
            ]
        },
        disclaimer: "",
        liens : {
            repo : "https://gitlabinfo.iutmontp.univ-montp2.fr/laborieq/sae-3.01-groupe-5",
            depo : "",
            drive : "https://drive.google.com/drive/folders/1pJzi1n3EbvEumrnGbKt_YsB49W3ppGY6?usp=sharing"
        },
        content: (
            <div>
                <h1 className="text-2xl font-bold text-[#9c391b] mb-6 tracking-wide text-center">
                    Projet CTF+Z : Création d&apos;un Site Web de Capture The Flag
                </h1>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Le projet <span className="font-semibold text-[#9c391b]">CTF+Z</span>, réalisé dans le cadre de la deuxième année de BUT Informatique, consistait en la création d&apos;un site web de "Capture The Flag" (CTF) et le développement de divers défis pour gagner des flags. Ce projet, mené sur une période de trois mois en utilisant la méthodologie <span className="font-semibold text-[rgba(89,0,0,1)]">SCRUM</span>, a été une expérience enrichissante tant sur le plan technique que personnel.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Compétences Techniques
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Développement et Intégration</span> : J&apos;ai acquis des compétences en <span className="font-semibold text-[rgba(89,0,0,1)]">Python</span> et <span className="font-semibold text-[rgba(89,0,0,1)]">Flask</span>, et j&apos;ai appris à utiliser <span className="font-semibold text-[rgba(89,0,0,1)]">Docker</span> pour la gestion de conteneurs. Nous avons déployé notre application sur un VPS, ce qui m&apos;a permis de me familiariser avec la gestion de serveurs et la sécurisation des données.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Adaptation et Innovation</span> : En tant que Product Owner, j&apos;ai été responsable de l&apos;intégration des spécificités clientes à <span className="font-semibold text-[rgba(89,0,0,1)]">CTFd</span>, une plateforme open source conçue pour les compétitions de type Jeopardy. Cela m&apos;a permis de développer des compétences en adaptation de solutions existantes au contexte applicatif.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Gestion de Projet et Travail d&apos;Équipe
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Méthodologie SCRUM</span> : Ce projet a été l&apos;occasion de pratiquer les méthodes <span className="font-semibold text-[rgba(89,0,0,1)]">SCRUM</span> pour la gestion de projet. J&apos;ai appris à organiser le travail en sprints, à prioriser les tâches et à m&apos;adapter aux changements de dernière minute.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Collaboration</span> : Travailler dans une équipe pluridisciplinaire m&apos;a permis d&apos;acquérir des compétences interpersonnelles essentielles pour le travail collaboratif. Malgré les contraintes géographiques, nous avons réussi à maintenir une communication efficace et à livrer un produit de qualité.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Résultats et Réflexions
                </h2>
                <p className="text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Le projet CTF+Z a été une expérience très enrichissante qui m&apos;a permis de développer des compétences techniques et personnelles. J&apos;ai appris à être autonome, à gérer mon temps efficacement et à travailler en équipe. Ce projet a également été une excellente opportunité pour appliquer les méthodes <span className="font-semibold text-[rgba(89,0,0,1)]">SCRUM</span> et pour me familiariser avec de nouvelles technologies.
                </p>
            </div>

        ),
        skills_overview: ["1","2","3","4","5"],
        skills: [
            {
                idSkill: "1",
                idSubSkill: "modelisation",
                level: 2,
                justification: "En tant que Product Owner sur le projet CTF+Z, j'ai formalisé les besoins utilisateurs en rédigeant des user stories à partir de l'analyse du contexte des compétitions CTF, établissant les exigences fonctionnelles générales de la plateforme."
            },
            {
                idSkill: "1",
                idSubSkill: "specifications",
                level: 2,
                justification: "J'ai spécifié les exigences fonctionnelles et les contraintes (techniques, organisationnelles) dans le cadre du sprint 0, afin de cadrer les fonctionnalités attendues et de fournir une base claire à l'équipe de développement."
            },
            {
                idSkill: "2",
                idSubSkill: "solutions",
                level: 2,
                justification: "J'ai participé au choix des solutions techniques adaptées (CTFd, Docker, hébergement VPS) en tenant compte des contraintes du projet et du système cible, pour garantir une solution cohérente et déployable."
            },
            {
                idSkill: "3",
                idSubSkill: "env_dev",
                level: 2,
                justification: "J'ai contribué à la mise en place de l'environnement de travail et de déploiement (conteneurisation Docker, configuration des services) afin de disposer d'un cadre stable pour développer et tester la plateforme."
            },
            {
                idSkill: "3",
                idSubSkill: "integration",
                level: 3,
                justification: "J'ai participé au déploiement et à l'intégration de la plateforme sur un VPS avec Docker, en configurant les services réseau et en vérifiant le bon fonctionnement de l'ensemble pour rendre la solution opérationnelle."
            },
            {
                idSkill: "3",
                idSubSkill: "prototype",
                level: 2,
                justification: "J'ai appliqué des bonnes pratiques de sécurisation lors du développement (protection des routes sensibles, gestion des droits d'accès, validation des entrées, HTTPS), contribuant à la robustesse de la solution."
            },
            {
                idSkill: "4",
                idSubSkill: "deploiement",
                level: 2,
                justification: "J'ai participé au déploiement de la solution en conditions réelles sur un serveur accessible, en accompagnant sa mise à disposition pour les utilisateurs de la plateforme."
            },
            {
                idSkill: "5",
                idSubSkill: "cadrage",
                level: 2,
                justification: "J'ai évalué la faisabilité du projet lors du sprint 0 en analysant les ressources disponibles, les coûts d'hébergement, les limites de CTFd et les compétences de l'équipe, afin de dimensionner un périmètre réaliste."
            },
            {
                idSkill: "5",
                idSubSkill: "elaboration",
                level: 2,
                justification: "J'ai contribué à l'organisation du travail en mode Scrum (répartition des tâches, rituels) en définissant un mode de collaboration et de planification adapté au contexte de l'équipe."
            },
            {
                idSkill: "5",
                idSubSkill: "suivi",
                level: 2,
                justification: "J'ai mis en œuvre un suivi de projet régulier (daily meetings, sprint planning, sprint reviews) permettant d'ajuster les priorités, de suivre l'avancement et d'assurer la livraison dans les temps."
            },
            {
                idSkill: "4",
                idSubSkill: "tactique",
                level: 1,
                justification: "La prise en compte des usages des participants (organisation des épreuves, lisibilité des scores) a guidé certains choix, mais l'analyse formalisée des impacts organisationnels et de la conduite du changement reste à consolider."
            }
        ]
    },
    {
        id : "laposte",
        title: "Stage à La Poste",
        date: "2025-01",
        dateLabel: "Janvier - Avril 2025",
        description: "Dans le cadre de mon stage de deuxième année de BUT Informatique, j'ai eu l'opportunité de " +
            "travailler pendant 12 semaines au sein de la DSI BSCC de La Poste, plus précisément à la RPA Factory, " +
            "spécialisée dans la Robotic Process Automation (RPA). Ce stage a été une expérience professionnelle " +
            "enrichissante qui m'a permis de développer et d'appliquer un large éventail de compétences techniques et " +
            "organisationnelles.",
        type : "Experience Professionnelle",
        images : {
            logo : `${lien}laposte/logo.png`,
            preuves : [
                `${lien}laposte/img1.png`
            ]
        },
        disclaimer : "Étant donné le contexte de la réalisation de ce projet, je ne peux que donner la couverture de mon rapport de stage comme preuve.",
        liens : {},
        content: (
            <div>
                <h1 className="text-2xl font-bold text-[#9c391b] mb-6 tracking-wide text-center">
                    Stage à la DSI BSCC de La Poste : Expérience en Robotic Process Automation
                </h1>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Dans le cadre de mon stage de deuxième année de BUT Informatique, j&apos;ai eu l&apos;opportunité de travailler pendant 12 semaines au sein de la DSI BSCC de La Poste, plus précisément à la <span className="font-semibold text-[rgba(89,0,0,1)]">RPA Factory</span>, spécialisée dans la <span className="font-semibold text-[rgba(89,0,0,1)]">Robotic Process Automation (RPA)</span>. Ce stage a été une expérience professionnelle enrichissante qui m&apos;a permis de développer et d&apos;appliquer un large éventail de compétences techniques et organisationnelles.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Réalisation Technique
                </h2>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Durant ce stage, j&apos;ai été impliqué dans plusieurs projets clés, notamment la création, le développement et la mise en production d&apos;un robot, ainsi que la maintenance d&apos;un autre robot. J&apos;ai également participé à la migration de robots existants vers de nouvelles infrastructures, ce qui m&apos;a permis de comprendre les enjeux liés à l&apos;intégration de solutions dans un environnement de production. En outre, j&apos;ai contribué à la création de routes API, renforçant ainsi mes compétences en développement d&apos;applications sur des supports spécifiques.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Compétences Acquises
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Conception et Développement</span> : J&apos;ai appris à élaborer et implémenter des spécifications fonctionnelles et non fonctionnelles à partir des exigences, ainsi qu&apos;à adapter des solutions existantes au contexte applicatif. J&apos;ai également acquis des compétences en vérification et validation de la qualité des applications par les tests.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Structures de Données et Virtualisation</span> : J&apos;ai développé la capacité à choisir des structures de données complexes adaptées aux problèmes rencontrés et à utiliser des serveurs et des services réseaux virtualisés, ce qui a été essentiel pour le développement et la maintenance des robots.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Intégration et Collaboration</span> : Travailler au sein de la DSI BSCC m&apos;a permis de comprendre la diversité, la structure et la dimension de l&apos;informatique dans une organisation. J&apos;ai également appris à appliquer une démarche pour intégrer une équipe informatique au sein d&apos;une organisation et à mobiliser les compétences interpersonnelles pour travailler efficacement en équipe.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Communication Professionnelle</span> : J&apos;ai développé la capacité de rendre compte de mon activité professionnelle, ce qui a été crucial pour la collaboration avec les autres membres de l&apos;équipe et pour la réussite des projets.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Résultats et Réflexions
                </h2>
                <p className="text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Ce stage a été une expérience très enrichissante qui m&apos;a permis de développer des compétences techniques et professionnelles. J&apos;ai appris à être autonome, à travailler en équipe et à m&apos;adapter aux exigences d&apos;un environnement professionnel. Ce stage a également été une excellente opportunité pour appliquer des principes de conception et de développement, et pour me familiariser avec les enjeux de l&apos;intégration de solutions dans un environnement de production.
                </p>
            </div>

        ),
        skills_overview: ["1","2","3","4","5"],
        skills: [
            {
                idSkill: "1",
                idSubSkill: "specifications",
                level: 2,
                justification: "Au sein de la RPA Factory de La Poste, j'ai analysé les besoins métiers pour élaborer et implémenter les spécifications fonctionnelles et non fonctionnelles des robots RPA, en intégrant notamment les exigences de traçabilité (logs) pour assurer l'adéquation aux attentes de l'organisation."
            },
            {
                idSkill: "3",
                idSubSkill: "integration",
                level: 2,
                justification: "J'ai vérifié et validé la qualité des robots et des routes API via des analyses statiques (SonarQube) et des tests automatisés (Pytest, pytest-cov), participant à la recette des livrables avant leur mise en production."
            },
            {
                idSkill: "2",
                idSubSkill: "solutions",
                level: 2,
                justification: "J'ai formalisé des solutions techniques adaptées aux processus automatisés (choix de structures de données et d'échanges avec les systèmes tiers), en m'appuyant sur les contraintes du SI existant pour proposer des implémentations performantes."
            },
            {
                idSkill: "3",
                idSubSkill: "env_dev",
                level: 2,
                justification: "J'ai utilisé et configuré des environnements virtualisés (machines virtuelles) pour migrer des robots vers une nouvelle infrastructure, en installant les dépendances nécessaires et en garantissant un cadre d'exécution stable et sécurisé."
            },
            {
                idSkill: "3",
                idSubSkill: "prototype",
                level: 2,
                justification: "J'ai développé et fait évoluer des briques logicielles (robots RPA, routes API) répondant aux besoins métiers, en respectant les contraintes de qualité et d'intégration au système d'information de La Poste."
            },
            {
                idSkill: "4",
                idSubSkill: "deploiement",
                level: 3,
                justification: "J'ai participé à la mise en production et au déploiement de robots RPA dans le SI de La Poste, en assurant leur intégration dans un contexte professionnel réel avec des exigences de fiabilité et de disponibilité."
            },
            {
                idSkill: "4",
                idSubSkill: "evolution",
                level: 2,
                justification: "J'ai contribué à l'évolution continue des automatisations en migrant des robots vers de nouvelles infrastructures et en ajoutant des dispositifs de supervision (logs, gestion des erreurs) pour garantir la pérennité des solutions."
            },
            {
                idSkill: "4",
                idSubSkill: "tactique",
                level: 2,
                justification: "J'ai observé l'intégration de la RPA dans les processus métiers de différents départements et les impacts sur les pratiques, ce qui m'a permis de comprendre les enjeux d'adoption et d'accompagnement du changement (visite d'une PIC, échanges avec les équipes)."
            },
            {
                idSkill: "5",
                idSubSkill: "cadrage",
                level: 2,
                justification: "J'ai été confrontée aux enjeux d'alignement d'un projet d'automatisation avec les objectifs de l'organisation (gains de productivité, réduction des tâches répétitives, qualité de traitement), en tenant compte des contraintes d'un grand groupe."
            },
            {
                idSkill: "5",
                idSubSkill: "suivi",
                level: 2,
                justification: "J'ai rendu compte régulièrement de mon activité lors des points d'équipe (avancement, choix techniques, difficultés), contribuant au suivi du travail et à la transparence sur l'état des livrables."
            }
        ]
    },
    {
        id: "snorlax",
        title: "Snorlax — Site de critiques ",
        date: "2025-11",
        dateLabel: "Novembre 2025 - Janvier 2026",
        description: "Projet académique réalisé en duo dans le cadre du BUT Informatique, consistant à développer une application full-stack autour du thème des critiques de recettes de cuisine, avec une API REST Symfony/API Platform et un client Vue.js.",
        type: "Projet",
        images: {
            // logo: `${lien}snorlax/logo.svg`,
            preuves: [
            ]
        },
        liens: {
            repo: "https://gitlabinfo.iutmontp.univ-montp2.fr/site-de-critiques", // à compléter avec l'URL de déploiement
        },
        content: (
            <div>
                <h1 className="text-2xl font-bold text-[#9c391b] mb-6 tracking-wide text-center">
                    Snorlax — Site de critiques
                </h1>
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2">
                    <span className="text-[rgba(89,0,0,1)] text-sm italic">Durée : ~2 mois (projet académique en duo)</span>
                    <span className="bg-[#9c391b]/20 text-[#9c391b] font-semibold px-3 py-1 rounded-full text-xs">SAE</span>
                </div>
                <p className="mb-6 text-justify text-[rgba(89,0,0,1)] leading-relaxed">
                    Snorlax est une application full-stack de critiques de recettes de cuisine. L'objectif était de concevoir un SI complet de bout en bout, comprenant une API REST et un client web, avec un déploiement en production sur serveur réel sécurisé.
                </p>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Réalisation technique
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">API REST</span> : développée avec <span className="font-semibold text-[rgba(89,0,0,1)]">Symfony</span> et <span className="font-semibold text-[rgba(89,0,0,1)]">API Platform</span>, exposant les ressources (recettes, critiques, utilisateurs) selon les standards REST.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Client web</span> : développé avec <span className="font-semibold text-[rgba(89,0,0,1)]">Vue.js</span>, consommant l'API et offrant une interface utilisateur moderne et réactive.
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Déploiement</span> : mise en production sur un serveur réel avec sécurisation Apache (HTTPS, configuration des virtual hosts).
                    </li>
                    <li>
                        <span className="font-semibold text-[rgba(89,0,0,1)]">Gestion des rôles</span> : système de validation admin pour la modération des critiques.
                    </li>
                </ul>

                <h2 className="text-xl font-bold text-[#9c391b] mb-3 mt-8 tracking-wide border-l-4 border-[#9c391b] pl-3">
                    Gestion de projet
                </h2>
                <ul className="list-disc list-inside space-y-2 text-[rgba(89,0,0,1)] pl-2">
                    <li>Travail en duo avec dépôt GitLab organisé (branches, commits, historique).</li>
                    <li>Répartition explicite des tâches documentée dans le README.</li>
                    <li>Respect d'une deadline fixe avec livrables normés (archive zip, README structuré, déploiement).</li>
                    <li>Veille technologique sur API Platform et Vue.js via documentation officielle et ressources complémentaires.</li>
                </ul>
            </div>
        ),
        skills_overview: ["1","2","3","4","5"],
        skills: [
            {
                idSkill: "2",
                idSubSkill: "traduction",
                level: 3,
                justification: "J'ai conçu une architecture full-stack complète (API REST Symfony/API Platform, client Vue.js) en traduisant les besoins en une structure cohérente, avec séparation claire des responsabilités et communication par API standardisée."
            },
            {
                idSkill: "3",
                idSubSkill: "prototype",
                level: 3,
                justification: "J'ai développé et fait évoluer les briques logicielles de l'application (recettes, critiques, utilisateurs) en prototypant les fonctionnalités progressivement et en adaptant le modèle de données aux besoins."
            },
            {
                idSkill: "4",
                idSubSkill: "deploiement",
                level: 3,
                justification: "J'ai déployé l'application en production sur un serveur réel avec configuration Apache et sécurisation HTTPS, rendant la solution opérationnelle et accessible en ligne."
            },
            {
                idSkill: "4",
                idSubSkill: "tactique",
                level: 2,
                justification: "J'ai pris en compte les impacts d'une plateforme de critiques (modération des contenus, responsabilité éditoriale) en intégrant un système de validation admin pour encadrer les usages."
            },
            {
                idSkill: "5",
                idSubSkill: "elaboration",
                level: 2,
                justification: "J'ai travaillé en duo avec une organisation explicite (répartition des tâches documentée, dépôt GitLab structuré, respect d'une deadline), ce qui a soutenu la réalisation du projet de bout en bout."
            },
            {
                idSkill: "1",
                idSubSkill: "modelisation",
                level: 1,
                justification: "Les besoins fonctionnels (gestion des recettes, critiques, utilisateurs) ont été identifiés pour guider le développement, mais la formalisation d'une analyse de contexte et d'une modélisation métier complète reste à consolider."
            }
        ]
    },
]