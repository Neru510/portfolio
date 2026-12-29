import SocialMedia from "@/app/components/Social-Media";

export default function Contacts() {
    return (
        <section className="min-h-screen pt-16 flex flex-col items-center justify-center px-4" id={"contact"}>
            <div className="w-full max-w-lg bg-[#ffd969] rounded-2xl shadow-lg border border-[#9c391b]/30 p-8 md:p-12">
                <h2 className="text-3xl md:text-4xl font-extrabold text-[rgba(89,0,0,1)] mb-8 text-center tracking-wide">Me contacter</h2>
                <form>
                    <input
                        name="name"
                        type="text"
                        className="w-full mb-4 px-4 py-3 rounded-md bg-[#f8e5a8]/60 border-2 border-[#9c391b]/40 focus:border-[#9c391b] text-[rgba(89,0,0,1)] font-medium text-lg transition-all duration-300 outline-none placeholder:text-[rgba(89,0,0,0.45)]"
                        placeholder="Nom"
                    />
                    <input
                        name="email"
                        type="email"
                        className="w-full mb-4 px-4 py-3 rounded-md bg-[#f8e5a8]/60 border-2 border-[#9c391b]/40 focus:border-[#9c391b] text-[rgba(89,0,0,1)] font-medium text-lg transition-all duration-300 outline-none placeholder:text-[rgba(89,0,0,0.45)]"
                        placeholder="Email"
                    />
                    <textarea
                        name="text"
                        className="w-full mb-4 px-4 py-3 rounded-md bg-[#f8e5a8]/60 border-2 border-[#9c391b]/40 focus:border-[#9c391b] text-[rgba(89,0,0,1)] font-medium text-lg transition-all duration-300 outline-none placeholder:text-[rgba(89,0,0,0.45)] h-[150px] resize-vertical"
                        placeholder="Commentaire"
                    />
                    <input
                        type="submit"
                        value="ENVOYER"
                        className="w-full bg-[#9c391b] hover:bg-[#7a2d16] text-[#ffd969] font-bold text-xl py-3 rounded-md border-0 cursor-pointer transition-all duration-300 tracking-wider font-montserrat"
                    />
                </form>
                <div className="mt-8 flex justify-center">
                    <SocialMedia tone="dark" />
                </div>
            </div>
        </section>
    );
}
