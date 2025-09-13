import testimonial from './Testimonial.css';
import ellipsis13 from '../assets/Ellipse 13.png';
import ellipsis14 from '../assets/Ellipse 14.png';
import ellipsis15 from '../assets/Ellipse 15.png';
function Testimonial(){
    return(
        <section className="container testimonial ">
            <div className="testimonial-text mt-5 mb-5">
            <h3>Students Testimonials</h3>
            <p className=''> Here’s what our student have to say about their transformative learning  
             experience, real stories, real growth. Discover firsthand the impact our   
             courses have had on their lives.</p>

            </div>

            {/* testimonial image */}
             <div >
             {/* <marquee behavior="scroll" direction="left"> */}
              <div className=' container testimonial-box ' >
                 <div className='testimonial-image ' >
                    <div className=' d-flex gap-3 ' >
                    <img className='' src={ellipsis13} />
                    <p className='p1'>Wade Warren <br />
                    Web Developer <br /> ✨✨✨✨✨ </p>
                   </div>
                   <p>Enrolling in courses at Elearning platform  <br /> 
                   was a game changer for me. Absolutely transformative experience </p>
                 </div>


                 <div className='testimonial-image'>
                  <div className=' d-flex gap-3 ' >
                    <img className='' src={ellipsis14} />
                    <p className='p1'>Wade Warren <br />
                     Web Developer <br /> ✨✨✨✨✨ </p>
                 </div>
                 <p>Enrolling in courses at Elearning platform  <br /> 
                   was a game changer for me. Absolutely transformative experience </p>
                 </div>

                  <div className='testimonial-image'>
                  <div className=' d-flex gap-3' >
                    <img className='' src={ellipsis15} />
                    <p className='p1'>Wade Warren <br />
                     Web Developer <br /> ✨✨✨✨✨ </p>
                 </div>
                 <p>Enrolling in courses at Elearning platform  <br /> 
                   was a game changer for me. Absolutely transformative experience </p>
                 </div>
                 
             </div>
            {/* </marquee>   */}
            </div> 
             
        </section>
    )
}

export default Testimonial;