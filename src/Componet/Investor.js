
import coinbase from '../assets/Coinbase.png';
import amazon from '../assets/amazon.png';
import meta from '../assets/meta.png';
import adobe from '../assets/Adobe.png';
import airbnb from '../assets/Airbnb.png';
import investor from './Investor.css';
function Investor() {
  return (
    <main>
    
      <section>
        {/* investor section */}
  <div className="investor-section overflow-hidden w-full">
    <div className="marquee flex items-center gap-8">
      <img src={coinbase} alt="coinbase" />
      <img src={amazon} alt="amazon" />
      <img src={meta} alt="meta" />
      <img src={adobe} alt="adobe" />
      <img src={airbnb} alt="airbnb" />

      
   </div>
  </div>     
      </section>
     
    </main>
  );
}

export default Investor;
