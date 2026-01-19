// src/pages/About.jsx
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

import teamImage from '../assets/images/pms1.jpg'; 
import successImage from '../assets/images/pms2.jpg'; 
import remoteWorkImage from '../assets/images/pms3.jpg';


export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-7 py-lg-8 bg-gradient-to-br" style={{ background: 'linear-gradient(135deg, #1e3a8a, #7c3aed)' }}>
        <div className="container text-center text-white">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8">
              <h1 className="display-4 display-lg-3 fw-bold mb-4">
                Connecting Talent with Opportunity<br />
                <span style={{ background: 'linear-gradient(135deg, #60a5fa, #a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Fairly & Efficiently
                </span>
              </h1>
              <p className="lead fs-4 opacity-90 mb-5">
                We created a platform where skilled professionals find meaningful work and businesses hire top talent — quickly, transparently, and without middleman fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-6 bg-white">
        <div className="container py-4">
          <div className="row text-center g-5">
            <div className="col-6 col-md-3">
              <h3 className="display-4 fw-bold text-primary">120k+</h3>
              <p className="fs-5 text-muted">Active Professionals</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-4 fw-bold text-primary">18k+</h3>
              <p className="fs-5 text-muted">Companies & Clients</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-4 fw-bold text-primary">4.9M+</h3>
              <p className="fs-5 text-muted">Applications Processed</p>
            </div>
            <div className="col-6 col-md-3">
              <h3 className="display-4 fw-bold text-primary">96%</h3>
              <p className="fs-5 text-muted">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-7 py-lg-8 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <img src={teamImage} alt="Diverse talent & employers collaborating" className="img-fluid rounded shadow-lg" />
            </div>
            <div className="col-lg-6 order-lg-1">
              <h2 className="display-5 fw-bold mb-4">Our Mission</h2>
              <p className="fs-4 text-muted lh-lg mb-4">
                We exist to make hiring and job hunting <strong>fair, fast, and transparent</strong> — eliminating gatekeepers, high fees, and wasted time for both sides.
              </p>
              <ul className="list-unstyled mt-4">
                <li className="mb-3 d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-success me-3 mt-1 fs-4"></i>
                  <span className="fs-5">No placement fees for talent — ever</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-success me-3 mt-1 fs-4"></i>
                  <span className="fs-5">Verified employers & secure payments</span>
                </li>
                <li className="mb-3 d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-success me-3 mt-1 fs-4"></i>
                  <span className="fs-5">Smart matching that saves time for everyone</span>
                </li>
                <li className="d-flex align-items-start">
                  <i className="bi bi-check-circle-fill text-success me-3 mt-1 fs-4"></i>
                  <span className="fs-5">Tools that empower both freelancers & hiring teams</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-7 py-lg-8">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="text-center mb-5">
                <h2 className="display-5 fw-bold">How It Started</h2>
                <p className="lead text-muted">Born from real pain in the job market</p>
              </div>
              <div className="row g-5 align-items-center">
                <div className="col-md-6">
                  <img 
                    src={successImage} 
                    alt="Successful hire handshake" 
                    className="img-fluid rounded-4 shadow-lg"
                  />
                </div>
                <div className="col-md-6">
                  <h3 className="fw-bold fs-3 mb-4">From Frustration to Fair Opportunity</h3>
                  <p className="text-muted fs-5 lh-lg">
                    In 2022, our founders — both former freelancers and hiring managers — experienced the same problems: high agency fees, ghosting, fake postings, slow hiring, and unfair competition.
                  </p>
                  <p className="text-muted fs-5 lh-lg fst-italic">
                    “There has to be a better way — one that works for both sides.”
                  </p>
                  <p className="text-muted fs-5 lh-lg mt-4">
                    That realization led to the creation of this platform: a direct, transparent marketplace where talent and opportunity meet efficiently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-7 py-lg-8 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-4">Our Core Values</h2>
            <p className="lead text-muted">What drives every decision we make</p>
          </div>
          <div className="row g-4">
            {[
              { 
                icon: 'bi-rocket-takeoff-fill', 
                color: 'primary', 
                title: "Speed & Efficiency", 
                desc: "We remove barriers so great talent finds great work — and great companies hire fast." 
              },
              { 
                icon: 'bi-shield-check-fill', 
                color: 'success', 
                title: "Transparency & Fairness", 
                desc: "No hidden fees, no fake jobs, no biased algorithms — everything is clear and equitable." 
              },
              { 
                icon: 'bi-lightbulb-fill', 
                color: 'warning', 
                title: "Innovation First", 
                desc: "We continuously improve matching, tools, and experience based on real user feedback." 
              },
              { 
                icon: 'bi-people-fill', 
                color: 'info', 
                title: "Built for Both Sides", 
                desc: "Every feature is designed with job seekers and employers in mind — never one at the expense of the other." 
              }
            ].map((value, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="card text-center h-100 bg-white rounded-4 shadow-sm hover-shadow-lg transition">
                  <div className="card-body p-4">
                    <div className={`text-${value.color} mb-4`}>
                      <i className={`${value.icon} fs-1`}></i>
                    </div>
                    <h4 className="fw-bold fs-4 mb-3">{value.title}</h4>
                    <p className="text-muted fs-5">{value.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-7 py-lg-8 text-center" style={{ background: 'linear-gradient(135deg, #1e40af, #7c3aed)' }}>
        <div className="container py-5 text-white">
          <h2 className="display-5 fw-bold mb-4">Ready to Find Your Next Opportunity?</h2>
          <p className="lead fs-4 opacity-90 mb-5">
            Whether you're looking for work or building a team — your next big step starts here.
          </p>

          <div className="row justify-content-center">
            <div className="col-12 col-md-4 mb-3 mb-md-0">
              <Link
                to="/jobs"
                className="btn btn-light btn-lg px-7 rounded-pill fw-bold w-100"
              >
                Browse Jobs <i className="bi bi-search ms-2"></i>
              </Link>
            </div>

            <div className="col-12 col-md-4">
              <Link
                to="/post-job"
                className="btn btn-primary border-3 btn-lg rounded-pill fw-bold w-100"
              >
                Post a Job — Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}