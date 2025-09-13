import getInTouch from './GetInTouch.css'

function GetInTouch(){
    return(
        <section >
        <div className="get-in-touch text-center">
        <h3 className=' pt-5'>Get in touch</h3>
        <p>Subscribe us to get in touch and enjoy discount, promos and much!</p>
        <div className='get-in-touch-button '>
            <input className='' placeholder='Your Email'/>
            <button className='mb-5'>Subscribe</button>
        </div>
        </div>
    </section>
    )
}

export default GetInTouch;