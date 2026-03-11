import CardList from "../../components/Card/cardList";
import Pagination from "../../components/Pagination/pagination";
const postData = [
    {
        id: 1,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Card Title 1",
    },
    {
        id: 2,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Card Title 2",
    },
    {
        id: 3,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Card Title 3",
    },
    {
        id: 4,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Card Title 4",
    },
    {
        id: 5,
        image: "https://imgs.search.brave.com/wJDQVGJRiTHnPjxJWdALh0aceJMtcL-hU-KQ9YN3lww/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2VyaGF0YXZpemUu/Y29tL2lkZWEvbGEv/MzIvbXlhc3NldHMv/cHJvZHVjdHMvMjE4/L3ByZXR0eS0ybGkt/YXZpemUtYmV5YXpf/bWluLmpwZz9yZXZp/c2lvbj0xNzcwMjc3/OTAy",
        code: "Card Title 5",
    }
]

function Avizeler() {
    return (
        <div className="min-h-screen bg-bg text-body font-sans">
            <h2 className="text-[30px] font-display font-bold text-center py-10">AVİZELER</h2>
            <CardList postData={postData} />
            <Pagination />
        </div>
    )
}
export default Avizeler;