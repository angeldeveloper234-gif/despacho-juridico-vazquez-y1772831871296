import { motion } from "framer-motion";

export function Features() {
    const areas = [
        {
            id: "01",
            title: "Derecho Familiar",
            desc: "Resolución de divorcios, pensiones y custodia con enfoque humano.",
            price: "Asesoría Personalizada"
        },
        {
            id: "02",
            title: "Derecho Laboral",
            desc: "Defensa de derechos laborales y cálculo de liquidaciones.",
            price: "Defensa Estratégica"
        },
        {
            id: "03",
            title: "Gestión Inmobiliaria",
            desc: "Seguridad jurídica en compra, venta y arrendamiento de propiedades.",
            price: "Protección Patrimonial"
        }
    ];

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <div className="max-w-2xl">
                        <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                            Áreas de Práctica
                        </p>
                        <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
                            Especialización <span className="text-[#D4AF37] italic">Jurídica</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group relative p-12 bg-[#0F1216] hover:bg-[#141414] transition-all duration-700"
                        >
                            <span className="font-mono text-[10px] text-[#D4AF37] mb-8 block opacity-50">ÁREA {area.id}</span>

                            <h3 className="text-3xl font-display text-white mb-6 group-hover:text-[#D4AF37] transition-colors">
                                {area.title}
                            </h3>

                            <p className="text-zinc-500 font-sans font-light text-base leading-relaxed mb-8">
                                {area.desc}
                            </p>

                            <div className="pt-8 border-t border-white/5">
                                <p className="text-white font-display text-sm tracking-tight group-hover:text-[#D4AF37] transition-colors">
                                    {area.price}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}