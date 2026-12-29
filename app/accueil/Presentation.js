import Image from "next/image";
import LinkHover from "@/app/components/LinkHover";

const BREAKPOINT = "xl"; // Modifie ici: sm, md, lg, xl, 2xl

export default function Presentation() {
    const bp = BREAKPOINT + ":";
    
    const classes = {
        row: `${bp}flex-row`,
        p: `${bp}p-12`,
        text: `${bp}text-lg`,
        flex1: `${bp}flex-[3]`,
        orderLast: `${bp}order-last`,
        textLeft: `${bp}text-left`,
        ml: `${bp}ml-10`,
        textSize: `text-4xl ${bp}text-5xl`,
        w: `w-48 h-48 ${bp}w-70 ${bp}h-70`,
        mt: `mt-4 ${bp}mt-6`,
    };

    return (
        <section className="min-h-screen pt-20 px-6 scroll-mt-10" id="about">
            <h1 className={`${classes.textSize} font-extrabold text-white [paint-order:stroke_fill] [-webkit-text-stroke:4px_rgba(100,8,8,0.9)] drop-shadow-[0_2px_10px_rgba(255,244,200,0.7)] tracking-widest mb-8 text-center ${classes.textLeft} ${classes.ml}`}>
                À propos de moi
            </h1>
            
            {/* Container principal avec le fond blur */}
            <div className={`w-full mx-auto bg-[#ffd969] rounded-2xl shadow-lg border border-[#9c391b]/30 p-6 ${classes.p} flex flex-col ${classes.row} gap-6 items-stretch`}>
                
                {/* Image: premier dans le code, mais order-last sur desktop → à droite */}
                <div className={`flex flex-col items-center justify-center ${classes.flex1} ${classes.orderLast}`}>
                    <div className={`${classes.w} rounded-full overflow-hidden border-4 border-[#9c391b]/40 shadow-xl bg-[#f8e5a8] flex items-center justify-center`}>
                        <Image
                            src="/portfolio/img/pp.jpeg"
                            alt="Héloïse Rigaux"
                            className="object-cover w-full h-full"
                            height="300"
                            width="300"
                            unoptimized
                        />
                    </div>
                    <a
                        href="/portfolio/img/CV_RIGAUX_Heloise.pdf"
                        download
                        className={`${classes.mt} px-6 py-2 bg-[#9c391b] hover:bg-[#7a2d16] text-[#ffd969] font-semibold rounded-md shadow-md text-center w-max transform transition-transform duration-200 hover:scale-105`}
                    >
                        Télécharger mon CV
                    </a>
                </div>

                {/* Texte: deuxième dans le code, order-0 par défaut → à gauche sur desktop */}
                <div className={`flex-1 text-[rgba(89,0,0,1)] text-base ${classes.text} leading-relaxed font-light text-justify`}>
                    <p>
                        Je suis animée par une idée simple :
                        <b className="font-semibold text-[#9c391b]"> apprendre pour mieux comprendre, et comprendre pour mieux agir.</b>
                        <br /><br />

                        Chaque expérience ouvre une nouvelle perspective :
                        <span className="font-medium text-[#9c391b]"> le code</span> comme levier d'autonomie,
                        <span className="font-medium text-[#9c391b]"> la gestion de projet</span> comme espace de création collective,
                        <span className="font-medium text-[#9c391b]"> le débat</span> comme outil de réflexion et d'apprentissage.
                        <br /><br />

                        Mon parcours n'a rien de parfaitement linéaire, mais il est guidé par une constante :
                        <span className="text-[#9c391b]"> le désir d'apprendre, de concevoir et de transmettre.</span>
                        <br /><br />

                        Je viens de rejoindre l'<span className="text-gray-100">Université de Technologie de Troyes</span> dans le parcours
                        <span className="font-medium text-[#9c391b]"> Informatique et Système d'Information</span>, où je continue de développer une réelle polyvalence,
                        alliant vision stratégique, compétences techniques et sens du travail en équipe.
                        <br /><br />

                        Ce désir d'apprentissage s'exprime à travers chacun de mes projets. En 2025, j'ai mené
                        <b className="font-semibold text-[#9c391b]"> la conception et le développement du site GoPetSit</b>, une start-up dédiée à la garde d'animaux.
                        J'y ai assuré la gestion du projet tout en participant activement au développement, en collaboration étroite avec la fondatrice et une équipe de cinq personnes.
                        <br /><br />

                        Mon engagement au sein de structures comme l'association étudiante
                        <a className="font-medium text-[#9c391b]" href="https://www.instagram.com/licornes.asso/" target="_blank" rel="noopener noreferrer" aria-label="LICORNES (lien externe)"> LICORNES </a>
                        ou le
                        <a className="font-medium text-[#9c391b]" href="https://www.festivaldujeu-montpellier.org/" target="_blank" rel="noopener noreferrer" aria-label="Festival du jeu (lien externe)"> festival du jeu </a>
                        m'a permis de mieux comprendre les dynamiques internes des organisations et l'importance de l'apprentissage collectif.
                        <br /><br />

                        Je poursuis ma formation avec l'envie de créer des projets utiles, durables et ouverts aux autres.
                        <b className="font-semibold text-[#9c391b]"> Comprendre, créer, transmettre : ce fil conducteur continue de guider chacun de mes choix.</b>
                    </p>
                </div>
            </div>
        </section>
    );
}