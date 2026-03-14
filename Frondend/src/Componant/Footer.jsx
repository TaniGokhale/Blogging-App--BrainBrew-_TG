import "../styles/footer.css";

export default function Footer(){
 return(
  <footer className="footer">

   <div className="footer-container">

    <div className="footer-brand">
      <h2>BrainBrew</h2>
      <p>Share ideas. Brew knowledge ☕</p>
    </div>

   
    <div className="footer-links">
      <h4>Quick Links</h4>
      <a href="/">Home</a>
      <a href="/login">Login</a>
      <a href="/signup">Signup</a>
    </div>


    <div className="footer-contact">
      <h4>Contact</h4>
      <a footer-links>📧 brainbrew_blogs@gmail.com</a>
      <p>Made with ❤️ by You</p>
    </div>

   </div>

   <div className="footer-bottom">
     © {new Date().getFullYear()} BrainBrew — All Rights Reserved
   </div>

  </footer>
 );
}