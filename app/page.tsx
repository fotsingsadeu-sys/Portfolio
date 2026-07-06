import Image from "next/image";
import 'remixicon/fonts/remixicon.css'

export default function Home(){
  return (
    <div className="text-black bg-white mt-10">
      <div className="text-center">
        <h2 className="text-xl text-blue-400">HELLO !</h2>
        <h1 className="mt-2">JE SUIS <span className="text-blue-400 text-2xl font-normal">OWEN SADEU,</span> <span className="font-bold text-2xl text-blue-400">Developpeur Full Stack</span></h1>
        <p className="mt-3">Ma mission principale est de concevoir des <br />solutions innovantes pour digitaliser vos besoins et de <br />creer de la valeur dans le monde grace au numerique.</p>
        <div className="mt-3">
          <ul className="flex gap-10 justify-center">
            <li className="border-2 border-blue-400 rounded-full pl-3 pr-3 pt-1 pb-1 text-white bg-blue-400 hover:text-white">Me Contacter</li>
             <li className="border-2 border-blue-400 rounded-full pl-3 pr-3 pt-1 pb-1 text-blue-400 bg-white hover:text-white hover:bg-blue-400">Mes Realisations</li>
          </ul>
          <p className="mt-10"></p>
          <i className="pt-10 ri-scroll-to-bottom-fill"></i>
        </div>
      </div>

        <div className="text-center">
          <h1 className="mt-20 text-4xl">A Propos de moi</h1>
          <p>Passionne par le developpement Web/Mobile et par <br /> l'apprentissage de nouvelles competences technologiques. Mon objectif est de <br /> contribuer au developpement de l'utilisation du digitale et/ou numerique en apportant <br />des solutions aux  personnes qui veulent donner naissance a leur projet. </p>
          <div className="flex justify-around p-10">
            
            <h2 className="bg-blue-50 p-10"><i className="ri-calendar-line bg-blue-300 p-2 rounded-full"></i><br />2+ annees d'experiences</h2>
            <h2 className="bg-blue-50 p-10"><i className="ri-code-s-slash-line bg-blue-300 p-2"></i> <br /> 5+ projets complets</h2>
            <h2 className="bg-blue-50 p-10"><i className="ri-user-follow-line bg-blue-300 p-2"></i> <br />10+ Clients satisfaits</h2>
          </div>
          
        </div>
        
      


      
    </div>


  )
}