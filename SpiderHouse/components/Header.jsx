import './header.css';

const headerStyles = `
.site-header { background: #161616; border-bottom-color: #34312c; }
.brand-logo { display: block; width: 140px; max-width: 100%; height: auto; }
.div5 a, .account-link { color: #d3cec5; }
.div5 a:hover, .account-link:hover, .div5 a[aria-current="page"] { color: #e7aa55; }
.div5 .nav-cta { background: #e7aa55; color: #161616; }
.div5 .nav-cta:hover { background: #f0bf74; color: #161616; }
.account-icon { color: #d3cec5; }
.account-icon:hover, .account-icon:hover .account-link { color: #e7aa55; }
@media (max-width: 760px) { .brand-logo { width: 60px; } }
`;

export default function Header() {
    return (
        <>
            <style>{headerStyles}</style>
            <header className="site-header">
                <div className="parent">
                    <div className="div2">
                        <a className="brand" href="#home" aria-label="Spiderhouse home">
                            <img className="brand-logo" src="/spiderhouse_homeonly.jpg" alt="Spiderhouse" />
                        </a>
                    </div>
                    <nav className="div5" aria-label="Main navigation">
                        <a href="#home" aria-current="page">Home</a>
                        <a href="#services">Services</a>
                        <a href="#work">Our work</a>
                        <a href="#about">About</a>
                        <a className="nav-cta" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
                    </nav>
                    <div className="div3">
                        <a className="account-icon" href="#account" aria-label="Your account">
                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                <circle cx="12" cy="8" r="3.5" />
                                <path d="M5.5 20c.5-3.5 2.8-5.5 6.5-5.5s6 2 6.5 5.5" />
                            </svg>
                            <span className="account-link">Account</span>
                        </a>
                    </div>
                </div>
            </header>
        </>
    );
}
