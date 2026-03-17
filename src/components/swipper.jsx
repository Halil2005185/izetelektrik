import izetLogo from "/images/izetlogo.png"
import swb from "/images/swp.png"
import backimg from "/images/backimg.webp"
function swipper() {
    return (<section>
        <div className="hidden md:block w-full swipe-cards pt-8 py-10 relative h-[500px]">
            <img src={izetLogo} className="absolute top-[50%] h-[400px] translate-y-[-50%] object-contain" alt="Swipe Card 1" />
            <img src={swb} className="w-screen h-full object-cover" alt="Swipe Card 1" />
        </div>
        <div className="block md:hidden relative " >
            <img src={backimg} alt="imgae" />
            <img src={izetLogo} className="z-10 absolute top-[50%] left-[50%] h-[200px] translate-y-[-50%] translate-x-[-50%] object-contain" alt="Swipe Card 1" />
        
        </div>
    </section>
    );
}

export default swipper;
