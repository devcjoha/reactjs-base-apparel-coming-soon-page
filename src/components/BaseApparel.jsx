import "./BaseApparel.css";
// import imageBackground from "../assets/images/bg-pattern-desktop.svg";
import imageHero from "../assets/images/hero-desktop.jpg";
import imageMobile from "../assets/images/hero-mobile.jpg";
import headerLogo from "../assets/images/logo.svg";
import EmailForm from "./EmailForm";

function BaseApparel() {
  return (
    <div className="sections-container">
      <div className="section-1">
        {/* <img className="img-desktop" src={imageBackground} alt="hero-desktop" /> */}
        <header className="header-logo">
          <img className="img-logo" src={headerLogo} />
        </header>
        <img className="img-mobile" src={imageMobile} alt="hero-mobile" />
        <div className="text-input-container">
          <h1 className="heading">
            <span className="were-heading">WE'RE </span>COMING SOON
          </h1>
          <p className="hello-text">
            Hello fellow shoppers! We're currently building our new fashion
            store. Add your email below to stay up-to-date with announcements
            and our launch deals.
          </p>
          <EmailForm />
          <div className="footer">
            <p className="attribution">
              Challenge by{" "}
              <a
                href="https://www.frontendmentor.io?ref=challenge"
                target="_blank"
             >
                Frontend Mentor
              </a>{" "}
              Coded by <a href="https://github.com/devcjoha">Carla Johanna</a>.
            </p>
          </div>
        </div>
      </div>
      <div className="section-2">
        <img className="img-desktop" src={imageHero} alt="hero-desktop" />
      </div>
    </div>
  );
}

export default BaseApparel;
