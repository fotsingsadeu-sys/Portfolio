import Link from "next/link"
export default function Header(){
    return(
        
            <div className="flex justify-between items-center p-5 bg-white text-black">
                <div>
                    <h1>OS</h1>
                </div>
                <div className="pr-5">
                    <ul className="flex gap-5">
                    <li className="cursor-pointer hover:text-blue-400"><link rel="stylesheet" href="" />Accueil</li>
                    <li className="cursor-pointer hover:text-blue-400"><link rel="stylesheet" href="" />A Propos </li>
                    <li className="cursor-pointer hover:text-blue-400"><link rel="stylesheet" href="" /> Competences </li>
                    <li className="cursor-pointer hover:text-blue-400"><link rel="stylesheet" href="" /> Projets </li>
                    <li className="cursor-pointer hover:text-blue-400"><link rel="stylesheet" href="" /> Contact </li>
                </ul>
                </div>
                
            </div>           

)}