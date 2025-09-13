import footer from './Footer.css'

function Footer(){
    return(
     <section className='footer mt-5'>
        <div className='footer-text container d-flex justify-content-center pt-5 gap-2 text-light'>
          <p>© Copyrights</p>
          <p>Busy brain</p>
          <p>all Rights reserved</p>
        </div>
        <hr className='bg-light' />
        <div className='footer-text text-center pb-3'>
          <p className='fs-5'>Designed by Busy_Brain</p>
        </div>
     </section>
    )
}

export default Footer;