import LinksNav from "../../components/linksNav";
import CardList from "../../components/Card/cardList";
import Kategorilet from "../../components/Kategoriler/kategoriler";
import Swipper from "../../components/swipper";

function home() {
    return (
        <div className="max-w-full" >
            <Swipper />
            <LinksNav />
            <CardList />
            <Kategorilet />
        </div>
    );
}
export default home;