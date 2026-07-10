import Image from "next/image";
import 'remixicon/fonts/remixicon.css'

export default function Home(){
  return (
    <div className="text-black bg-white mt-10">
      <div className="text-center bg-blue-50 p-10 mt-10">
        <h2 className="text-xl text-blue-400">HELLO !</h2>
        <h1 className="mt-2">JE SUIS <span className="text-blue-400 text-2xl font-normal">OWEN SADEU,</span> <span className="font-bold text-2xl text-blue-400">Developpeur Full Stack</span></h1>
        <p className="mt-3">Ma mission principale est de concevoir des <br />solutions innovantes pour digitaliser vos besoins et de <br />creer de la valeur dans le monde grace au numerique.</p>
        <div className="mt-5">
          <ul className="flex gap-10 justify-center">
            <li className="border-2 border-blue-400 rounded-full pl-3 pr-3 pt-1 pb-1 text-white bg-blue-400 hover:text-white cursor-pointer">Mes Realisations</li>
            <li className="border-2 border-blue-400 rounded-full pl-3 pr-3 pt-1 pb-1 text-blue-400 bg-white hover:text-white hover:bg-blue-400 cursor-pointer">Me Contacter</li>
          </ul>
          <p className="mt-10"></p>
          <i className="pt-10 ri-scroll-to-bottom-fill"></i>
        </div>
      </div>


        <div className="text-center">
          <h1 className="mt-20 text-4xl">A Propos de moi</h1>
          <div className="mt-3">
            <h2 className="bg-blue-300 h-1 w-48 m-auto rounded-2xl"></h2>
          </div>          
          <p className="mt-5">Passionne par le developpement Web/Mobile et par <br /> l'apprentissage de nouvelles competences technologiques. Mon objectif est de <br /> contribuer au developpement de l'utilisation du digitale et/ou numerique en apportant <br />des solutions aux  personnes qui veulent donner naissance a leur projet. </p>        
          <div className="flex justify-around mt-10">
            <div className="bg-blue-50 p-10 ">
              <h2><i className="ri-calendar-line bg-blue-300 p-2 rounded-full"></i></h2>
              <h2 className="mt-5">2+ annees d'experiences</h2>
            </div>
            <div className="bg-blue-50 p-10">
              <div><h2><i className="ri-code-s-slash-line bg-blue-300 p-2 rounded-full"></i></h2></div>
              <div><h2 className="mt-5">5+ projets complets</h2></div>
            </div>
            <div className="bg-blue-50 p-5">
              <div><h2><i className="ri-user-follow-line bg-blue-300 p-2 rounded-full"></i></h2></div>
              <div><h2 className="mt-3">10+ Clients satisfaits</h2></div>
            </div>
          </div>    
        </div>   


        <div className="mt-20 bg-blue-50 p-10">
          <h1 className="text-4xl text-center"> Mes Competences </h1>
          <div className="mt-3"><p className="bg-blue-300 m-auto h-1 w-48 rounded-2xl"></p></div>
            <div className="flex justify-around mt-10 gap-2 items-center">
              <div>
                <div>
                  <h1 className="mt-5">HTML</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"><div className="bg-blue-100 h-5 w-1/ rounded-2xl"></div></h3>
                </div>
                <div>
                  <h1 className="mt-5">CSS</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
                <div>
                  <h1 className="mt-5">JavaScipt</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
              </div> 

              <div>
                <div>
                  <h1 className="mt-5">React.js</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
                <div>
                  <h1 className="mt-5">Next.js</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
                <div>
                  <h1 className="mt-5">TypeScipt</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
              </div> 

              <div>
                <div>
                  <h1 className="mt-5">Node.js</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
                <div>
                  <h1 className="mt-5">Tailwind.css</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
                <div>
                  <h1 className="mt-5">Git</h1>
                  <h3 className="mt-1 bg-blue-700 h-5 w-100 rounded-2xl"></h3>
                </div>
              </div>
            </div>
        </div>
         
    </div>


  )
}