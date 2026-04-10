
    import React, {Component} from 'react';
    import { Link } from 'react-router-dom';
    import architecture from '../../assets/3TierArch.png';
    import './Home.css';

    class Home extends Component {
        render () {
        return (
          <main className="home-page">
            <div className="home-page__glow home-page__glow--one" />
            <div className="home-page__glow home-page__glow--two" />

            <section className="home-page__hero">
              <p className="home-page__kicker">Cloud Native Demo</p>
              <h1 className="home-page__title">WELCOME TO AWS 3-TIER WEB APP DEMO</h1>
              <p className="home-page__subtitle">
                Deploy a modern web tier, app tier, and database tier architecture with clean
                request flow and production-like networking.
              </p>

              <div className="home-page__actions">
                <Link to="/db" className="home-page__btn home-page__btn--primary">Open Database Demo</Link>
                <a href="https://aws.amazon.com/" target="_blank" rel="noreferrer" className="home-page__btn home-page__btn--ghost">Explore AWS</a>
              </div>

              <div className="home-page__metrics">
                <article>
                  <h2>3</h2>
                  <p>Tiers</p>
                </article>
                <article>
                  <h2>1</h2>
                  <p>Unified Demo</p>
                </article>
                <article>
                  <h2>24x7</h2>
                  <p>Cloud Ready</p>
                </article>
              </div>
            </section>

            <section className="home-page__visual">
              <img className="home-page__image" src={architecture} alt="3-tier web application architecture" />
            </section>
          </main>
        );
      }
    }

    export default Home;