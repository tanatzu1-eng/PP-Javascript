import Link from 'next/link'


const paginas = ['pagina-uno', 'pagina-dos', 'pagina-tres']


export default function blog() {
    return(
        <ul>
            {paginas.map((slug) => (
                <li key={slug}>
                    <Link href={`blog/${slug}`}>{slug}</Link>
                </li>
            ))}
        </ul>
    );
};
