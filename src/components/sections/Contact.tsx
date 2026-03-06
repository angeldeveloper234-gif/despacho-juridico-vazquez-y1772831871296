import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail } from "lucide-react";
import { config } from "@/config";

export function Contact() {
    const { contact } = config;
    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log("Data", data);
        alert("Mensaje enviado. Nos pondremos en contacto.");
    };

    return (
        <section id="contact" className="relative py-32 bg-[#0F1216]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Contacto <span className="text-[#D4AF37]">Directo</span>
                        </h2>

                        <div className="space-y-8 mb-16">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Oficina</h4>
                                    <p className="text-zinc-400 max-w-xs">{contact.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Teléfono</h4>
                                    <p className="text-zinc-400">{contact.phone}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2 font-bold">Email</h4>
                                    <p className="text-zinc-400">{contact.email}</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="space-y-2">
                                <input
                                    {...register("name")}
                                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-zinc-700 text-sm tracking-widest"
                                    placeholder="NOMBRE COMPLETO"
                                />
                            </div>
                            <div className="space-y-2">
                                <input
                                    {...register("phone")}
                                    className="w-full bg-transparent border-b border-zinc-800 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-zinc-700 text-sm tracking-widest"
                                    placeholder="TELÉFONO"
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full bg-white text-black hover:bg-[#D4AF37] rounded-none py-4 uppercase tracking-[0.2em] text-xs font-bold transition-all duration-300"
                            >
                                ENVIAR CONSULTA
                            </Button>
                        </form>
                    </div>

                    <div className="h-[500px] w-full bg-zinc-900 relative overflow-hidden grayscale invert contrast-125 brightness-75 border border-white/5">
                        <iframe
                            src={contact.mapUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}