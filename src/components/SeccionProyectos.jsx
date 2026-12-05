import { Link } from "react-router-dom";
import imgPH from "../assets/nosotros-uno.jpg"
import img1 from "../assets/underMike.jpeg"
import img2 from "../assets/CbMm.jpeg"
import img3 from "../assets/caminos-uno.png"

const SeccionProyectos = () =>{

  return (
    <section className="h-full w-screen overflow-hidden bg-zinc common-padding">
      <div className="w-[100%] h-[100%] text-white gap-10">
        <div className='card__container flex-wrap'>
            <article className="card__article">
              <img src={img1} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc">2026 Alemania/Perú</span>
                <h2 className="card__title">Under Mike</h2>
                <Link></Link>
              </div>
            </article>
            <article className="card__article">
              <img src={img2} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc">2027 Perú</span>
                <h2 className="card__title">Chico Bueno, mundo malo</h2>
                <Link></Link>
              </div>
            </article>
            <article className="card__article">
              <img src={img3} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc">2025 Perú</span>
                <h2 className="card__title">Todos mis caminos son la destrucción</h2>
                <Link></Link>
              </div>
            </article>
            <article className="card__article">
              <img src={imgPH} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc"></span>
                <h2 className="card__title">Coming soon</h2>
                <Link></Link>
              </div>
            </article>
            <article className="card__article">
              <img src={imgPH} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc"></span>
                <h2 className="card__title">Coming soon</h2>
                <Link></Link>
              </div>
            </article>
            <article className="card__article">
              <img src={imgPH} alt="Imagen representando un frame de un proyecto" className="card__img"/>
              <div className="card__data">
                <span className="card__desc"></span>
                <h2 className="card__title">Coming soon</h2>
                <Link></Link>
              </div>
            </article>
          </div>
          {/* 
          <div className="h-[10rem] w-[20rem] border-2 border-white p-4 rounded flex flex-col justify-end hover:h-[12rem] hover:w-[22rem]">
            <h2 className="font-bold text-2xl">Conociendo Ucrania</h2>
            <p>Producción: 2020</p>
          </div>
          */}
      </div>
    </section>
  );
}
export default SeccionProyectos