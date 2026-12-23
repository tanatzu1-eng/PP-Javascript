export default async function PostPage({params}: {params: Promise<{slug: string}>;}) {
    const {slug} = await params;

    return(
        <div>
            <h3>Post: {slug}</h3>
        </div>
    )
}