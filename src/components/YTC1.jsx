import imgUno from "../assets/GraffitiEnglish.jpg";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger)

const YTC1 = () => {

    useGSAP(() => {
        gsap.fromTo('.fadein', {
            opacity: 0,
        }, {
            opacity: 1,
            scrollTrigger: {
            trigger: '.fadein',
            end: 'bottom bottom',
            scrub: true,
            },
        })
    })

  return (
        <section className="w-full bg-zinc overflow-hidden flex items-center px-8 py-4 md:py-16">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-start lg:flex-row gap-8 lg:justify-center">
                <div className="fadein sm:w-[80%] md:w-[70%] lg:w-[50%] grow">
                    <img src={imgUno} alt="Escena todos mis caminos" className="rounded-lg shadow-lg" />
                </div>
                <div className="lg:w-2/5 font-helvetica grow flex flex-col justify-between gap-4">
                    <div className="text-lg gap-2 flex flex-col">
                        <h1 className="fadein text-5xl lg:text-4xl xl:text-5xl text-yellow-10">
                            Chico bueno, mundo malo.
                        </h1>
                        <div className="fade flex justify-center gap-4 text-[10px] min-[448px]:text-sm xl:text-md md:justify-start text-white font-nb font-bold">
                            <p className="border-2 border-solid border-white rounded-3xl px-1 min-[370px]:px-2">Año: 2027</p>  
                            <p className="border-2 border-solid border-white rounded-3xl px-1 min-[370px]:px-2">Duración: 1h 40min</p>
                            <p className="border-2 border-solid border-white rounded-3xl px-1 min-[370px]:px-2">País: Perú, Lima</p>
                        </div>
                        <h4 className="fadein text-white hidden xl:contents">
                            Cuatro grafiteros adolescentes recorren la ciudad de Lima entre trabajos informales y salidas nocturnas. Cuando llegan nuevos trenes
                            a la ciudad, se obsesionan con la idea de grafitearlos. Mientras preparan la misión, breves historias de graffiti revelan los contrastes
                            sociales de Lima y las distintas formas de vivir esta subcultura.
                        </h4>
                        <h4 className="fade text-white contents 2xl:hidden">
                            Cuatro grafiteros adolescentes recorren la ciudad de Lima entre trabajos informales y salidas nocturnas. Cuando llegan nuevos trenes
                            a la ciudad, se obsesionan con la idea de grafitearlos. Mientras preparan la misión, breves historias de graffiti revelan los contrastes
                            sociales de Lima y las distintas formas de vivir esta subcultura.
                        </h4>
                    </div>
                    <div className="self-center lg:self-start w-32 border-2 border-solid border-white text-center rounded-3xl hover:border-yellow text-white hover:text-yellow">
                    <Link to="/ReproductorDocumental">
                        <p className="fadein text-lg">
                            Mirar Teaser
                        </p>
                    </Link>
                    </div>
                </div>
            </div>
        </section>
  )
}

export default YTC1