import edd from '../assets/edd4.png';
import boy2 from '../assets/boy2.png';
import boy from '../assets/boy.png';
import girl from '../assets/girl.png';
import main from './Main.css';
import frame25 from '../assets/Frame25.png';
import frame26 from '../assets/Frame26.png';
import frame27 from '../assets/Frame27.png';
import frame28 from '../assets/Frame28.png';

function Main() {
  return (
    <main> 
      <section className="container d-md-flex flex-wrap justify-content-between gap-5 main  mb-5">
      
        <div className="main-image-dotted mb-5">
            <div className="main-image">
              <div className="main-image-circle ">
                <div className="circle-1"><img src={edd} alt="Main Image" /></div>
                <div className="circle-2"><img src={boy2} alt="Main Image" /></div>
              </div>
              <div>
                <div className="circle-3"><img src={boy} alt="Main Image" /></div>
                <div className="circle-4"><img src={girl} alt="Main Image" /></div>
              </div>

            </div>    
        </div>

        
        <div className=" main-text mb-5 mt-3">
            <h3><span>Benefits</span> From Our Online Learning</h3>
            <div>
                <div className="text-box d-flex gap-3 mt-3 ">
                   <img className='' src={frame25} alt="frame25" />
                   <div className='mb-3'>
                       <h5>Online Degrees</h5>
                       <p>Earn accredited degree from the comfort of your home, <br /> opening door to a world of possibilities</p>
                   </div>
                </div>

                <div className="text-box d-flex gap-3 ">
                   <img className='' src={frame26} alt="frame26" />
                   <div>
                       <h5>Short Courses</h5>
                       <p>Earn accredited degree from the comfort of your home, <br /> opening door to a world of possibilities</p>
                   </div>
                </div>

                <div className="text-box d-flex gap-3">
                   <img className='' src={frame27}alt="frame27" />
                   <div>
                       <h5>Training From Experts</h5>
                       <p>Earn accredited degree from the comfort of your home, <br /> opening door to a world of possibilities</p>
                   </div>
                </div>

                <div className="text-box d-flex gap-3">
                   <img className='' src={frame28} alt="frame28" />
                   <div>
                       <h5>1.5K+ For Video Courses</h5>
                       <p>Earn accredited degree from the comfort of your home, <br /> opening door to a world of possibilities</p>
                   </div>
                </div>
            </div>
        </div>
      </section>
    </main>
  );
}

export default Main;
