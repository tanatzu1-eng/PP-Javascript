import Link from "next/link"


export default function Navbar() {
    return(
        <div className="grid grid-cols-12 grid-rows-1 bg-purple-950 py-5">
            <Link className="col-span-2 col-start-2 text-center bg-purple-900 rounded p-2 m-1" href="/">Pagina Principal</Link>
            <Link className="col-span-2 col-start-4 text-center bg-purple-900 rounded p-2 m-1" href="/about">About</Link>
            <Link className="col-span-2 col-start-6 text-center bg-purple-900 rounded p-2 m-1" href="/contact">Contacts</Link>
            <Link className="col-span-2 col-start-8 text-center bg-purple-900 rounded p-2 m-1" href="/proyects/web">Proyectos Web</Link>
            <Link className="col-span-2 col-start-10 text-center bg-purple-900 rounded p-2 m-1" href="/dashboard">Dashboard</Link>
            <Link className="col-span-2 col-start-2 text-center bg-purple-900 rounded p-2 m-1" href="/blog">blog</Link>
        </div>
    );
};
