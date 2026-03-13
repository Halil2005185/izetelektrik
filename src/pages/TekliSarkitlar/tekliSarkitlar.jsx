import CardList from "../../components/Card/cardList"
function TekliSarkitlar() {
    return (
        <div>
            <h2 className="text-[30px] font-display font-bold text-center py-10">Tekli Sarkıtlar</h2>
            <CardList categorySlug="tekli-sarkitlar" />
        </div>
    )
}
export default TekliSarkitlar;