import "./App.css";
import { useState } from "react";
import peliF from "./assets/shrek.jpeg";
import libF from "./assets/finn.jpeg";
import cancF from "./assets/standing.jpeg";
import serieF from "./assets/betty.jpeg";
import juegoF from "./assets/pz.jpeg";
import depoF from "./assets/foot.jpeg";
const HeaderContent = () => {
  return (
    <header>
      <h1>Mis Favoritos</h1>
    </header>
  );
};

const Navbar = (props) => {
  return (
    <nav>
      
      <ul>
        {props.data.map((song)=>(
        <li key={song.id} onClick={()=>props.fncClick(song)} style={{cursor:"pointer"}}>
          <img src= {song.img} alt={song.name} style={{width:"30px",height:"30px", marginRight:"8px"
            ,verticalAlign:"middle",borderRadius:"5px"
          }} />{song.name}
        </li>))}
      </ul>
    </nav>
  );
};

const MainContent = (props) => {
  return (
    <main>
      <section><h2>{props.data&& props.data.name}</h2><p>{props.data&& props.data.descripcion}</p></section>
    </main>
  );
};

const AsideContent = (props) => {
  return (
    <aside><section>
      <img src={props.data&&props.data.img} alt={'selecciona un objeto para ver su descripcion'} style={{
        width:'200px', height:'200px',margin:'10px',borderRadius:'10px'
      }}/>
      </section>
    </aside>
  );
};

const FooterContent = () => {
  return (
    <footer>
      <p>la persona a la que la pagina se baso es: david gustavo soto calderon de 5f casa:huflepuff</p>
    </footer>
  );
};

function App() {const handleClick =(data)=>{setSong(data);};
  const [song,setSong]=useState();
  const SongsData=[{id:1,name:"shrek",img:peliF,descripcion:"es una pelicula de un ogro verde que vive en un pantano y le gusta estar solo hasta que conoce a un burro parlante que lo acompaña en sus aventuras."},
  {id:2,name:"huckle berry y finn",img:libF,descripcion:"es un libro que narra las aventuras de dos niños que huyen de sus hogares para vivir libres en la naturaleza, enfrentándose a diversos desafíos y descubriendo la importancia de la amistad y la libertad."},
  {id:3,name:"i'm still standing",img:cancF,descripcion:"es una cancion de elton john que habla sobre la resiliencia y la superacion personal, transmitiendo un mensaje de esperanza y fortaleza ante las adversidades."},
  {id:4,name:"betty la fea colombia",img:serieF,descripcion:"es una serie de television colombiana que cuenta la historia de una mujer inteligente y capaz que, a pesar de su apariencia poco convencional, logra triunfar en el mundo de la moda y el amor."},
  {id:5,name:"project zomboid",img:juegoF,descripcion:"project zomboid es un juego de supervivencia en un mundo post-apocaliptico infestado de zombis, donde los jugadores deben gestionar recursos, construir refugios y enfrentarse a peligros para sobrevivir el mayor tiempo posible."},
{id:6,name:"football",img:depoF,descripcion:" es el nucleo que define brasil"},]
  return (
    <div>
      
      <Navbar data = {SongsData} fncClick = {handleClick}/>
      <HeaderContent />
      <MainContent data={song}/>
      <AsideContent data={song}/>
      <FooterContent />
    </div>
  );
}

export default App;


