import CardItem from "./cardItem";

const postData = [
    {
        id: 1,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Pretty 2li Avize Beyaz",
    },
    {
        id: 2,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Klasik Kristal Avize",
    },
    {
        id: 3,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Modern LED Sarkit",
    },
    {
        id: 4,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Galeri Boşluğu Avize",
    },
    {
        id: 5,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Altın Aplik Duvar",
    },
    {
        id: 6,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Plafon LED Beyaz",
    },
];

function CardList() {
    return (
        <section className="w-[90%] max-w-[1280px] mx-auto py-16">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                <div>
                    <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-1">Koleksiyonumuz</p>
                    <h2 className="font-display font-bold text-3xl text-heading leading-tight">Öne Çıkan Ürünler</h2>
                </div>
                <a
                    href="/avizeler"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark border border-primary/30 hover:border-primary px-4 py-2 rounded-full transition-all duration-200 self-start sm:self-auto"
                >
                    Tüm Ürünler <span>→</span>
                </a>
            </div>

            {/* Card Grid */}
            <div className="flex flex-wrap justify-center gap-6">
                {postData.map((post, index) => (
                    <CardItem key={`${post.id}-${index}`} post={post} />
                ))}
            </div>
        </section>
    );
}
export default CardList;