import Navbar from "../components/Navbar";

const Level = ({ level, label }) => {
  const styles = {
    "À consolider": "bg-black/20 text-gray-200 border-white/25",
    "À confirmer": "bg-black/20 text-[#ffd969] border-[#ffd969]/70",
    "Confirmé": "bg-black/20 text-[#f8e5a8] border-[#f8e5a8]/60",
    "Maîtrisé": "bg-black/20 text-green-300 border-green-300/60",
  };
  return (
    <span className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border ${styles[label] || styles["À consolider"]}`}>
      {level} — {label}
    </span>
  );
};

const Tag = ({ children }) => (
  <span className="inline-block mt-2 mr-2 text-xs bg-black/20 text-[#ffd969] border border-[#ffd969]/60 px-2 py-0.5 rounded-full">{children}</span>
);

const Item = ({ title, level, levelLabel, children, tags = [] }) => (
  <div className="bg-[rgba(156,57,27,0.69)] rounded-xl p-4 border border-[#ffd969]/25">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
      <span className="text-white text-sm font-medium">{title}</span>
      <Level level={level} label={levelLabel} />
    </div>
    <p className="text-white/90 text-sm leading-relaxed">{children}</p>
    <div className="flex flex-wrap gap-1">{tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
  </div>
);

const Todo = ({ title }) => (
  <div className="bg-[rgba(156,57,27,0.45)] rounded-xl p-4 border border-dashed border-[#ffd969]/25">
    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
      <span className="text-white/80 text-sm font-medium">{title}</span>
      <Level level="Niveau 1" label="À consolider" />
    </div>
    <p className="text-white/70 text-sm leading-relaxed italic">À consolider — preuve à apporter au fil des projets et expériences à l'UTT.</p>
  </div>
);

export default function Apprentissage() {
  return (
    <div id="main-content">
      <Navbar />
      <div className="min-h-screen text-gray-200 px-4 py-12 pt-35">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <h1 className="text-4xl font-extrabold text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] tracking-wide mb-4 drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)]">Portfolio d'Apprentissage</h1>
            <p className="text-2xl text-white font-semibold max-w-2xl mx-auto mb-8 leading-relaxed [paint-order:stroke_fill] [-webkit-text-stroke:3px_rgba(100,8,8,0.9)] drop-shadow-[0_1px_4px_rgba(255,244,200,0.7)]">
              Bilan de mes compétences du référentiel <span className="font-bold">ISI (Informatique et Systèmes d'Information — UTT)</span>,
              construites à partir de mes projets académiques et professionnels. Les preuves présentées réutilisent mes expériences réelles ;
              les compétences non encore mobilisées sont indiquées comme <span className="font-bold">à consolider</span>.
            </p>
          </div>

          {/* BLOC 1 */}
          <div className="bg-[#ffd969] rounded-2xl shadow-lg p-8 mb-8 border border-[#9c391b]">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#c23d3d] text-gray-100 font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">1</span>
              <div>
                <h2 className="text-2xl font-bold text-[#9c391b] tracking-wide">Analyser</h2>
                <p className="text-[#ffd969]/80 text-sm italic">Analyser le contexte et formaliser les besoins d'un projet informatique ou de SI en prenant en compte la complexité socio-technique</p>
              </div>
            </div>

            <div className="space-y-4">
              <Item title="Définition du besoin" level="Niveau 2" levelLabel="À confirmer" tags={["GoPetSit"]}>
                Sur <span className="font-semibold text-yellow-200">GoPetSit</span>, j'ai analysé le contexte de la start-up et repéré les besoins utiles au projet (acteurs, usages, contraintes), en m'appuyant sur des échanges réguliers avec la cliente pour définir un périmètre stable servant de base à la suite du projet.
              </Item>
              <Item title="Modélisation des besoins métier" level="Niveau 2" levelLabel="À confirmer" tags={["GoPetSit", "CTF+Z", "Snorlax"]}>
                Sur <span className="font-semibold text-yellow-200">GoPetSit</span>, j'ai modélisé les besoins métier (mise en relation, réservation, gestion des profils) pour établir les exigences fonctionnelles générales. Sur <span className="font-semibold text-yellow-200">CTF+Z</span>, j'ai formalisé les besoins utilisateurs via des user stories en tant que Product Owner. Sur <span className="font-semibold text-yellow-200">Snorlax</span>, les besoins fonctionnels (recettes, critiques, utilisateurs) ont été identifiés pour guider le développement (modélisation formalisée à approfondir).
              </Item>
              <Item title="Spécifications (cahier des charges)" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Stage La Poste", "Nuit de l'Info 2025"]}>
                Sur <span className="font-semibold text-yellow-200">GoPetSit</span>, j'ai produit un cahier des charges structuré spécifiant les exigences fonctionnelles, techniques et non fonctionnelles, validé avec la cliente. En stage à <span className="font-semibold text-yellow-200">La Poste</span>, j'ai traduit les besoins métiers en spécifications pour les robots RPA (dont la traçabilité par logs). Sur la <span className="font-semibold text-yellow-200">Nuit de l'Info 2025</span>, j'ai défini des spécifications fonctionnelles à partir des besoins identifiés pour cadrer les développements.
              </Item>
            </div>
          </div>

          {/* BLOC 2 */}
          <div className="bg-[#ffd969] rounded-2xl shadow-lg p-8 mb-8 border border-[#9c391b]">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#d08a3c] text-gray-100 font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">2</span>
              <div>
                <h2 className="text-2xl font-bold text-[#9c391b] tracking-wide">Élaborer</h2>
                <p className="text-[#ffd969]/80 text-sm italic">Élaborer une solution numérique en prenant en compte les conséquences sur la société et les individus</p>
              </div>
            </div>

            <div className="space-y-4">
              <Item title="Modèles" level="Niveau 2" levelLabel="À confirmer" tags={["GoPetSit"]}>
                Sur <span className="font-semibold text-yellow-200">GoPetSit</span>, j'ai conçu le modèle de données du système (schéma relationnel sous MariaDB, entités utilisateurs/annonces/réservations et leurs relations) pour exprimer la structure du SI en cohérence avec les besoins métier.
              </Item>
              <Item title="Solutions techniques" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Alternance", "CTF+Z", "Stage La Poste", "Nuit de l'Info 2025"]}>
                J'ai formalisé des solutions techniques adaptées aux contextes : <span className="font-semibold text-yellow-200">GoPetSit</span> (Symfony MVC, MariaDB, Tailwind/JS, plugins tiers), <span className="font-semibold text-yellow-200">Alternance</span> (choix d'architecture pour QA-Copilot nourris par une veille IA/cloud), <span className="font-semibold text-yellow-200">CTF+Z</span> (CTFd, Docker, VPS), <span className="font-semibold text-yellow-200">La Poste</span> (structures d'échanges adaptées aux processus RPA) et <span className="font-semibold text-yellow-200">Nuit de l'Info</span> (Symfony API Platform, Vue.js, Docker, CI/CD).
              </Item>
              <Todo title="Évaluation du modèle (maquettes, règles de l'art, tests utilisateurs)" />
              <Item title="Traduction en architecture / spécifications détaillées" level="Niveau 3" levelLabel="Confirmé" tags={["Alternance — QA-Copilot", "Snorlax"]}>
                Sur <span className="font-semibold text-yellow-200">QA-Copilot</span> (alternance), j'ai traduit le besoin en une architecture cohérente formalisée par des ADRs et un diagramme d'architecture, base du MVP. Sur <span className="font-semibold text-yellow-200">Snorlax</span>, j'ai conçu une architecture full-stack complète (API REST Symfony/API Platform, client Vue.js) avec une séparation claire des responsabilités.
              </Item>
            </div>
          </div>

          {/* BLOC 3 */}
          <div className="bg-[#ffd969] rounded-2xl shadow-lg p-8 mb-8 border border-[#9c391b]">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#9c391b] text-black font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">3</span>
              <div>
                <h2 className="text-2xl font-bold text-[#9c391b] tracking-wide">Concrétiser</h2>
                <p className="text-[#ffd969]/80 text-sm italic">Concrétiser une solution informatique en faisant preuve d'innovation dans un souci de faisabilité et de soutenabilité</p>
              </div>
            </div>

            <div className="space-y-4">
              <Item title="Environnement de développement" level="Niveau 2" levelLabel="À confirmer" tags={["CTF+Z", "Stage La Poste", "Nuit de l'Info 2025"]}>
                J'ai mis en place ou utilisé des environnements adaptés aux projets : <span className="font-semibold text-yellow-200">CTF+Z</span> (conteneurisation Docker, configuration des services), <span className="font-semibold text-yellow-200">La Poste</span> (machines virtuelles pour migration et configuration des robots) et <span className="font-semibold text-yellow-200">Nuit de l'Info</span> (Docker, GitHub Actions).
              </Item>
              <Item title="Prototypage & développement" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Alternance", "Stage La Poste", "Snorlax", "Nuit de l'Info 2025"]}>
                J'ai concrétisé des solutions logicielles en situation réelle : <span className="font-semibold text-yellow-200">GoPetSit</span> (développement Symfony, fonctionnalités de recherche/cartes/formulaires), <span className="font-semibold text-yellow-200">Alternance</span> (évolutions fullstack sur Abyssens/Pro-Archives, onboarding, versioning), <span className="font-semibold text-yellow-200">La Poste</span> (robots RPA et routes API), <span className="font-semibold text-yellow-200">Snorlax</span> (briques recettes/critiques/utilisateurs) et <span className="font-semibold text-yellow-200">Nuit de l'Info</span> (prototype API+front en temps contraint).
              </Item>
              <Item title="Intégration & recette" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Alternance", "CTF+Z", "Stage La Poste", "Nuit de l'Info 2025"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : stratégie de tests (unitaires, intégration, système, tests utilisateurs) validant la conformité avant mise à disposition. <span className="font-semibold text-yellow-200">Alternance</span> : intégration de fonctionnalités en production (Abyssens/Pro-Archives). <span className="font-semibold text-yellow-200">CTF+Z</span> : déploiement/intégration sur VPS Docker. <span className="font-semibold text-yellow-200">La Poste</span> : validation par SonarQube et tests automatisés (Pytest). <span className="font-semibold text-yellow-200">Nuit de l'Info</span> : vérification manuelle des endpoints/tokens.
              </Item>
            </div>
          </div>

          {/* BLOC 4 */}
          <div className="bg-[#ffd969] rounded-2xl shadow-lg p-8 mb-8 border border-[#9c391b]">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#5d8a66] text-gray-100 font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">4</span>
              <div>
                <h2 className="text-2xl font-bold text-[#9c391b] tracking-wide">Accompagner</h2>
                <p className="text-[#ffd969]/80 text-sm italic">Accompagner le déploiement et les usages d'une solution/SI avec une logique d'amélioration continue</p>
              </div>
            </div>

            <div className="space-y-4">
              <Item title="Tactique de transformation des usages" level="Niveau 2" levelLabel="À confirmer" tags={["GoPetSit", "Alternance — Pro-Archives", "Stage La Poste", "Snorlax"]}>
                Sur <span className="font-semibold text-yellow-200">GoPetSit</span>, j'ai accompagné la cliente dans l'appropriation de l'outil (explication des choix, impacts sur l'activité). Sur <span className="font-semibold text-yellow-200">Pro-Archives</span>, j'ai tenu compte des usages des syndics et de leurs contraintes organisationnelles. À <span className="font-semibold text-yellow-200">La Poste</span>, j'ai observé les impacts de la RPA sur les pratiques métiers. Sur <span className="font-semibold text-yellow-200">Snorlax</span>, la mise en place d'une validation admin a répondu à un enjeu d'usage/modération.
              </Item>
              <Item title="Déploiement & accompagnement du changement" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "CTF+Z", "Stage La Poste", "Snorlax"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : mise en ligne du site (serveur, domaine) et accompagnement du client à la prise en main. <span className="font-semibold text-yellow-200">CTF+Z</span> : déploiement sur serveur accessible aux utilisateurs. <span className="font-semibold text-yellow-200">La Poste</span> : mise en production de robots RPA intégrés au SI. <span className="font-semibold text-yellow-200">Snorlax</span> : déploiement sur serveur réel sécurisé (Apache/HTTPS).
              </Item>
              <Item title="Évolution continue" level="Niveau 2" levelLabel="À confirmer" tags={["GoPetSit", "Alternance", "Stage La Poste"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : ajustements post-mise en ligne selon les retours client. <span className="font-semibold text-yellow-200">Alternance</span> : évolution du SI (versioning Pro-Archives, personnalisation de l'onboarding Abyssens) en réponse aux besoins utilisateurs. <span className="font-semibold text-yellow-200">La Poste</span> : supervision et migration d'automatisations (logs, gestion des erreurs) pour assurer leur pérennité.
              </Item>
            </div>
          </div>

          {/* BLOC 5 */}
          <div className="bg-[#ffd969] rounded-2xl shadow-lg p-8 mb-8 border border-[#9c391b]">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#4a6fa5] text-gray-100 font-bold text-xl rounded-full w-12 h-12 flex items-center justify-center shrink-0">5</span>
              <div>
                <h2 className="text-2xl font-bold text-[#9c391b] tracking-wide">Piloter / Sécuriser la livraison</h2>
                <p className="text-[#ffd969]/80 text-sm italic">Sécuriser la livraison d'une solution informatique alignée aux enjeux de l'organisation en pilotant un projet et des équipes</p>
              </div>
            </div>

            <div className="space-y-4">
              <Item title="Cadrage du projet" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Alternance", "CTF+Z", "Stage La Poste", "Nuit de l'Info 2025"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : évaluation des ressources/contraintes (budget, humain, technique) pour définir un périmètre réaliste aligné sur les enjeux de la start-up. <span className="font-semibold text-yellow-200">Alternance</span> : mesure de l'alignement des solutions (Abyssens/Pro-Archives) aux enjeux métiers. <span className="font-semibold text-yellow-200">CTF+Z</span> : étude de faisabilité au sprint 0 (coûts, limites, compétences). <span className="font-semibold text-yellow-200">La Poste</span> : compréhension des enjeux d'automatisation dans un grand groupe. <span className="font-semibold text-yellow-200">Nuit de l'Info</span> : arbitrage des ambitions sous contrainte de temps.
              </Item>
              <Item title="Organisation & planification" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "CTF+Z", "Snorlax", "Nuit de l'Info 2025"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : organisation d'une équipe de 6, répartition des rôles et planification. <span className="font-semibold text-yellow-200">CTF+Z</span> : travail en Scrum (répartition des tâches, rituels). <span className="font-semibold text-yellow-200">Snorlax</span> : travail en duo structuré (tâches documentées, GitLab, deadline). <span className="font-semibold text-yellow-200">Nuit de l'Info</span> : coordination d'équipe en hackathon.
              </Item>
              <Item title="Suivi & livraison" level="Niveau 3" levelLabel="Confirmé" tags={["GoPetSit", "Alternance — QA-Copilot", "CTF+Z", "Stage La Poste"]}>
                <span className="font-semibold text-yellow-200">GoPetSit</span> : suivi sur 5 mois (points réguliers, ajustements) jusqu'à la livraison. <span className="font-semibold text-yellow-200">Alternance</span> : pilotage autonome du POC QA-Copilot (étapes, livrables PRD/ADRs/MVP). <span className="font-semibold text-yellow-200">CTF+Z</span> : suivi Scrum (daily, planning, review). <span className="font-semibold text-yellow-200">La Poste</span> : reporting régulier en équipe.
              </Item>
            </div>
          </div>

          <p className="text-center text-gray-900 font-semibold text-lg mt-6 [paint-order:stroke_fill] [-webkit-text-stroke:2px_rgba(255, 255, 255,0.9)] drop-shadow-[0_1px_4px_rgba(255,244,200,0.7)]">
            Référentiel : ISI — Informatique et Systèmes d'Information, Université de Technologie de Troyes (RNCP37485).
          </p>

        </div>
      </div>
    </div>
  );
}
