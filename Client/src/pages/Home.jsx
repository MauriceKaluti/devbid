import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

// Replace these with real job-related images (or placeholders)
import slide1 from '../assets/images/pms.jpg';
import slide2 from '../assets/images/pms1.jpg';
import slide3 from '../assets/images/pms2.jpg';
import slide4 from '../assets/images/pms3.jpg';

import featureImg1 from '../assets/images/pms.jpg';
import featureImg2 from '../assets/images/pms1.jpg';
import featureImg3 from '../assets/images/pms2.jpg';

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      {/* Hero Carousel Section */}
      <section className="position-relative overflow-hidden" id="hero-section" style={{ height: '70vh', minHeight: '500px' }}>
        <div
          id="jobsPlatformCarousel"
          className="carousel slide carousel-fade h-100"
          data-bs-ride="carousel"
          data-bs-interval="7000"
          data-bs-pause="false"
        >
          <div className="carousel-inner h-100">
            {/* Slide 1 */}
            <div className="carousel-item active h-100">
              <img
                src={slide1}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Freelancers working remotely"
              />
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.65), rgba(0,0,0,0.45))' }}></div>

              <div className="carousel-caption d-flex align-items-center h-100">
                <div className="container text-center text-white">
                  <h1 className="display-4 display-md-3 display-lg-2 fw-bold mb-3">
                    Find Your Next Great Opportunity
                  </h1>
                  <p className="lead fs-5 mb-4 opacity-90">
                    Connect with top employers and exciting projects — remote, hybrid, or on-site.
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                    <Link to="/jobs" className="btn btn-primary btn-lg px-5 rounded-pill fw-bold">
                      Browse Jobs
                    </Link>
                    {!user && (
                      <Link to="/register" className="btn btn-outline-light btn-lg px-5 rounded-pill fw-bold">
                        Create Free Profile
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item h-100">
              <img
                src={slide2}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Employer reviewing talent"
              />
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'rgba(13,110,253,0.45)' }}></div>

              <div className="carousel-caption d-flex align-items-center h-100">
                <div className="container text-center text-white">
                  <h1 className="display-4 display-md-3 display-lg-2 fw-bold mb-3">
                    Hire Top Talent Faster
                  </h1>
                  <p className="lead fs-5 mb-4 opacity-90">
                    Post jobs, receive quality applications, and build your dream team — all in one place.
                  </p>
                  <Link to="/jobs/post" className="btn btn-light btn-lg px-5 rounded-pill fw-bold">
                    Post a Job Now <i className="bi bi-rocket-takeoff ms-2"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item h-100">
              <img
                src={slide3}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Job match notification"
              />
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5))' }}></div>

              <div className="carousel-caption d-flex align-items-center h-100">
                <div className="container text-center text-white">
                  <h1 className="display-4 display-md-3 display-lg-2 fw-bold mb-3">
                    Smart Matching & Instant Apply
                  </h1>
                  <p className="lead fs-5 mb-4 opacity-90">
                    AI-powered recommendations + one-click applications — save time for everyone.
                  </p>
                  <Link to="/jobs" className="btn btn-primary btn-lg px-5 rounded-pill fw-bold">
                    Discover Matches
                  </Link>
                </div>
              </div>
            </div>

            {/* Slide 4 */}
            <div className="carousel-item h-100">
              <img
                src={slide4}
                className="d-block w-100 h-100 object-fit-cover"
                alt="Successful hire celebration"
              />
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.75), rgba(0,0,0,0.55))' }}></div>

              <div className="carousel-caption d-flex align-items-center h-100">
                <div className="container text-center text-white">
                  <h1 className="display-4 display-md-3 display-lg-2 fw-bold mb-3">
                    Build Careers & Teams That Last
                  </h1>
                  <p className="lead fs-5 mb-4 opacity-90">
                    Join thousands of professionals and companies succeeding together.
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                    <Link to="/register" className="btn btn-light btn-lg px-5 rounded-pill fw-bold">
                      Sign Up Free
                    </Link>
                    <Link to="/jobs/post" className="btn btn-outline-light btn-lg px-5 rounded-pill fw-bold">
                      Hire Talent
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="carousel-indicators bottom-4">
            <button type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide-to="3" aria-label="Slide 4"></button>
          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#jobsPlatformCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold mb-4">Why Top Talent & Employers Choose Us</h2>
              <p className="lead text-muted mb-4">
                A modern, fair, and efficient platform built for both job seekers and hiring teams.
              </p>
              <div className="row g-4">
                <div className="col-6">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-primary fs-3 me-3"></i>
                    <div>
                      <h5 className="fw-bold">Zero Fees for Seekers</h5>
                      <small className="text-muted">Apply freely — no hidden costs.</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-primary fs-3 me-3"></i>
                    <div>
                      <h5 className="fw-bold">Verified Employers</h5>
                      <small className="text-muted">Work with trusted companies only.</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-primary fs-3 me-3"></i>
                    <div>
                      <h5 className="fw-bold">Smart Matching</h5>
                      <small className="text-muted">Get relevant jobs & candidates faster.</small>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="d-flex align-items-start">
                    <i className="bi bi-check-circle-fill text-primary fs-3 me-3"></i>
                    <div>
                      <h5 className="fw-bold">24/7 Support</h5>
                      <small className="text-muted">Help when you need it most.</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <img src={featureImg3} alt="Remote team success" className="img-fluid rounded-4 shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Powerful Tools for Everyone</h2>
            <p className="lead text-muted">Whether you're hiring or looking for work</p>
          </div>
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <i className="bi bi-person-badge-fill text-primary fs-1 mb-3"></i>
                <h4>Professional Profiles</h4>
                <p className="text-muted">Showcase skills, portfolio, certifications, and work history.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <i className="bi bi-briefcase-fill text-success fs-1 mb-3"></i>
                <h4>Easy Job Posting</h4>
                <p className="text-muted">Attract quality candidates with rich job descriptions & screening questions.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4">
                <i className="bi bi-graph-up-arrow text-info fs-1 mb-3"></i>
                <h4>Smart Recommendations</h4>
                <p className="text-muted">AI-powered matching for better fits and faster hires.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-md-3">
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                  <h3 className="fw-bold text-primary display-6">48k+</h3>
                  <p className="text-muted fs-5">Active Job Seekers</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                  <h3 className="fw-bold text-success display-6">12k+</h3>
                  <p className="text-muted fs-5">Companies Hiring</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                  <h3 className="fw-bold text-info display-6">94%</h3>
                  <p className="text-muted fs-5">Hire Success Rate</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card shadow-sm h-100 border-0">
                <div className="card-body">
                  <h3 className="fw-bold text-warning display-6">4.8/5</h3>
                  <p className="text-muted fs-5">User Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Sections – Seekers vs Employers */}
      <section className="py-5">
        <div className="container">
          {/* For Job Seekers */}
          <div className="row align-items-center g-5 mb-5">
            <div className="col-lg-6 order-lg-2">
              <img src={featureImg1} alt="Job seeker profile" className="img-fluid rounded-4 shadow-lg" />
            </div>
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold mb-4">For Job Seekers</h2>
              <p className="lead text-muted mb-4">
                Build your career with confidence — discover opportunities that match your skills.
              </p>
              <ul className="list-unstyled fs-5">
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Professional portfolio & resume builder</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Personalized job recommendations</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>One-click apply & application tracking</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Direct chat with employers</li>
              </ul>
              <Link to="/register" className="btn btn-primary btn-lg mt-3">
                Create Your Profile Free
              </Link>
            </div>
          </div>

          {/* For Employers */}
          <div className="row align-items-center g-5 flex-lg-row-reverse">
            <div className="col-lg-6">
              <img src={featureImg2} alt="Employer dashboard" className="img-fluid rounded-4 shadow-lg" />
            </div>
            <div className="col-lg-6">
              <h2 className="display-5 fw-bold mb-4">For Employers & Clients</h2>
              <p className="lead text-muted mb-4">
                Find and hire the right talent quickly — without endless searching.
              </p>
              <ul className="list-unstyled fs-5">
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Unlimited job postings</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Powerful applicant filtering & shortlisting</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Built-in interview scheduling & contracts</li>
                <li className="mb-3"><i className="bi bi-check-circle-fill text-success me-3"></i>Secure payments & milestone protection</li>
              </ul>
              <Link to="/jobs/post" className="btn btn-outline-primary btn-lg mt-3">
                Post Your First Job
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-5 bg-light">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold">Real Stories from Our Community</h2>
            <p className="lead text-muted">See why thousands trust us</p>
          </div>

          <Carousel
            responsive={{
              desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
              tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
              mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
            }}
            infinite
            autoPlay
            autoPlaySpeed={5000}
            keyBoardControl
            showDots
            removeArrowOnDeviceType={["tablet", "mobile","desktop"]}
            containerClass="carousel-container"
            itemClass="px-3"
          >
            {/* Testimonial cards */}
            {[
              { text: "Found my dream remote job in less than two weeks!", name: "Aisha M.", role: "UI/UX Designer" },
              { text: "Hired 3 excellent developers in one month — best platform we've used.", name: "James K.", role: "Tech Startup Founder" },
              { text: "Clean interface, great support, and real clients only.", name: "Mercy W.", role: "Full-Stack Developer" },
              { text: "Saved us countless hours on screening — highly recommend.", name: "Sarah N.", role: "HR Manager" },
              { text: "The milestone payments give me peace of mind every time.", name: "Kevin O.", role: "Freelance Web Developer" },
            ].map((t, i) => (
              <div key={i} className="h-100">
                <div className="card shadow-sm h-100 border-0">
                  <div className="card-body text-center p-4 p-lg-5">
                    <i className="bi bi-quote fs-1 text-primary mb-3 d-block opacity-50"></i>
                    <p className="fst-italic fs-5 mb-4">"{t.text}"</p>
                    <strong className="d-block mb-1">{t.name}</strong>
                    <small className="text-muted">{t.role}</small>
                  </div>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-5 bg-primary text-white text-center">
        <div className="container">
          <h2 className="display-5 fw-bold mb-3">Never Miss a Great Opportunity</h2>
          <p className="lead mb-4 opacity-90">
            Get new job alerts, hiring tips, and platform updates straight to your inbox.
          </p>
          <form className="row g-3 justify-content-center">
            <div className="col-md-5">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Your email address"
                required
              />
            </div>
            <div className="col-md-auto">
              <button type="submit" className="btn btn-light btn-lg px-5 rounded-pill fw-bold">
                Subscribe
              </button>
            </div>
          </form>
          <small className="d-block mt-3 opacity-75">
            We respect your privacy • Unsubscribe anytime
          </small>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-5 text-center bg-gradient-primary">
        <div className="container">
          <h2 className="display-4 fw-bold mb-4">Ready to Get Started?</h2>
          <p className="lead mb-5 fs-4">
            Whether you're looking for work or building a team — your next step is here.
          </p>
          <div className="d-flex flex-column flex-md-row gap-4 justify-content-center">
            <Link to="/jobs" className="btn btn-primary btn-lg px-5 py-3 rounded-pill fw-bold">
              Browse Open Jobs
            </Link>
            <Link to="/jobs/post" className="btn btn-outline-warning btn-lg px-5 py-3 rounded-pill fw-bold">
              Post a Job • Free Trial
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}