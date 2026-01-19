import { useState } from 'react';
import Footer from '../components/Footer';   // ← Import the new Footer

export default function Privacy() {

  return (
    <>
 <section>
   <div className="container py-5">
      <h1 className="display-6 fw-bold mb-5">
        <i className="fas fa-cog text-primary me-3"></i>Privacy
      </h1>
 
    </div>
 </section>

        {/* IMPORTED FOOTER */}
      <Footer />
    </>
  );
}