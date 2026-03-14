import { FaInstagram } from "react-icons/fa";

function Developer() {
    const skills = [
        { name: "React", icon: "⚛️" },
        { name: "Node.js", icon: "🟢" },
        { name: "JavaScript", icon: "🟨" },
        { name: "Tailwind CSS", icon: "🎨" },
        { name: "Strapi", icon: "🚀" },
    ];

    return (
        <div className="min-h-screen bg-bg flex items-center justify-center py-20 px-4">
            <div className="max-w-md w-full flex flex-col items-center gap-8">
                <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center text-white text-4xl font-bold shadow-card">
                    H{" "}
                </div>

                <div className="text-center">
                    <h1 className="font-display text-3xl font-bold text-heading">
                        Halil İsmail
                    </h1>
                    <p className="text-muted text-sm mt-1">Fullstack Web Developer</p>
                </div>

                <div className="w-full bg-white rounded-2xl border border-card-border shadow-card p-6">
                    <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                        Yetenekler
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill) => (
                            <div
                                key={skill.name}
                                className="flex items-center gap-2 px-3 py-2 rounded-full border border-card-border bg-bg text-sm font-medium text-body"
                            >
                                <span>{skill.icon}</span>
                                {skill.name}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full bg-white rounded-2xl border border-card-border shadow-card p-6 flex flex-col gap-3">
                    <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-1">
                        İletişim
                    </h2>
                    <a
                        className="flex items-center gap-3 text-sm text-body hover:text-primary transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                        href="https://wa.me/05399879801"
                    >
                        📞 0539 987 9801
                    </a>

                    <div className="flex items-center gap-[5px] ">
                        <FaInstagram className="text-lg text-pink-500" />
                        <a
                            href="https://instagram.com/halilproskin"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center text-sm text-body hover:text-primary transition-colors"
                        >
                            @halilproskin
                        </a>
                    </div>
                    <p className="text-xs text-muted text-center">
                        Bu web sitesi{" "}
                        <span className="text-primary font-semibold">Halil İsmail</span>{" "}
                        tarafından geliştirilmiştir.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Developer;
