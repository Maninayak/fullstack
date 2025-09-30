import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule, CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-logo">WorkZen EMS</div>
      <ul class="nav-links">
        <li><a routerLink="/signin">Sign In</a></li>
        <li><a routerLink="/signup" class="signup-btn">Sign Up</a></li>
      </ul>
    </nav>

    <!-- Hero Banner -->
    <header class="hero-banner">
      <div class="hero-content">
        <h1>Smarter Employee Management for Modern Teams</h1>
        <p>
          Empower your workforce with a seamless platform for records, 
          attendance, and performance – all in one place.
        </p>
        <div class="hero-buttons">
          <a routerLink="/signup" class="primary-btn">Get Started</a>
          <a routerLink="/demo" class="secondary-btn">Book Demo</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://remote.com/hs-fs/hubfs/Remote%20Website%20-%202025/(Approved)%20Snippets%20Library/All%20snippets/(Approved)%20All%20snippets/hris-hero_english@2x.webp?width=2000&name=hris-hero_english@2x.webp" 
             alt="Employee Management Illustration"/>
      </div>
    </header>

    <!-- Social Proof -->
    <section class="social-proof">
      <p>Trusted by leading companies worldwide</p>
      <div class="logos">
        <span class="logo-badge">Google</span>
        <span class="logo-badge">Infosys</span>
        <span class="logo-badge">TCS</span>
        <span class="logo-badge">Wipro</span>
      </div>
    </section>

    <!-- Features -->
    <section class="features">
      <h2>Key Features</h2>
      <div class="feature-grid">
        <div class="feature-card">
          <h3>Employee Records</h3>
          <p>Maintain complete profiles with department, salary and contact details.</p>
        </div>
        <div class="feature-card">
          <h3>Attendance Tracking</h3>
          <p>Real-time check-in and check-out with automated reports.</p>
        </div>
        <div class="feature-card">
          <h3>Performance Review</h3>
          <p>Set goals, monitor progress and generate performance summaries.</p>
        </div>
      </div>
    </section>

    <!-- Testimonials Carousel -->
    <section class="testimonials">
      <h2>A word from our customers</h2>
      <div class="testimonial-slider">
        <div class="testimonial" *ngFor="let t of testimonials; let i=index" [class.active]="i === activeIndex">
          <img [src]="t.photo" alt="{{t.name}}" />
          <blockquote>{{t.feedback}}</blockquote>
          <p class="customer-name">– {{t.name}}, {{t.role}}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta">
      <h2>Ready to Transform Your Employee Management?</h2>
      <p>Start your free trial today and experience a better way to manage your team.</p>
      <a routerLink="/signup" class="primary-btn">Start Free Trial</a>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-grid">
        <div>
          <h3>WorkZen EMS</h3>
          <p>Streamline your HR with a modern Employee Management System.</p>
        </div>
        <div>
          <h4>Product</h4>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Integrations</a></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Resources</h4>
          <ul>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Docs</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2025 WorkZen • All rights reserved</p>
      </div>
    </footer>
  `,
  styles: [`
    /* Navbar */
    .navbar { display:flex; justify-content:space-between; align-items:center; padding:1rem 2rem; background:#4f46e5; color:white; }
    .nav-links { list-style:none; display:flex; gap:1rem; }
    .nav-links a { color:white; text-decoration:none; font-weight:500; padding:0.5rem 1rem; border-radius:6px; transition:0.3s; }
    .signup-btn { background:white; color:#4f46e5 !important; font-weight:600; }
    .nav-links a:hover { background:rgba(255,255,255,0.2); }

    /* Hero */
    .hero-banner { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; padding:4rem 2rem; background:linear-gradient(135deg,#4f46e5 0%,#6366f1 100%); color:white; }
    .hero-content { flex:1; max-width:550px; }
    .hero-content h1 { font-size:2.8rem; margin-bottom:1rem; }
    .hero-content p { font-size:1.2rem; margin-bottom:2rem; color:#e5e7eb; }
    .hero-buttons { display:flex; gap:1rem; }
    .primary-btn, .secondary-btn { display:inline-block; padding:0.75rem 1.5rem; border-radius:6px; font-weight:600; text-decoration:none; transition:0.3s; }
    .primary-btn { background:white; color:#4f46e5; }
    .secondary-btn { border:2px solid white; color:white; }
    .primary-btn:hover { background:#f3f4f6; }
    .secondary-btn:hover { background:white; color:#4f46e5; }
    .hero-image { flex:1; text-align:center; margin-top:2rem; }
    .hero-image img { max-width:100%; border-radius:12px; box-shadow:0 8px 20px rgba(0,0,0,0.2); }

    /* Social Proof */
    .social-proof { text-align:center; padding:2rem; background:#f9fafb; }
    .logos { display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; }
    .logo-badge { background:#e5e7eb; padding:0.5rem 1rem; border-radius:6px; font-weight:600; color:#374151; }

    /* Features */
    .features { padding:3rem 2rem; text-align:center; }
    .feature-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:1.5rem; }
    .feature-card { background:white; padding:1.5rem; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,0.1); transition:0.3s; }
    .feature-card:hover { transform:translateY(-5px); }

    /* Testimonials */
    .testimonials { text-align:center; padding:4rem 2rem; background:#fff; }
    .testimonials h2 { font-size:2rem; margin-bottom:2rem; }
    .testimonial-slider { position:relative; max-width:700px; margin:auto; }
    .testimonial { display:none; transition:opacity 0.5s; }
    .testimonial.active { display:block; }
    .testimonial img { width:80px; height:80px; border-radius:50%; margin-bottom:1rem; }
    .testimonial blockquote { font-size:1.2rem; font-style:italic; color:#333; margin:0 auto; max-width:600px; }
    .customer-name { margin-top:1rem; font-weight:600; color:#555; }

    /* CTA */
    .cta { text-align:center; padding:4rem 2rem; background:#f3f4f6; }
    .cta h2 { font-size:2rem; margin-bottom:1rem; }
    .cta p { margin-bottom:2rem; }

    /* Footer */
    .footer { background:#1f2937; color:white; padding:3rem 2rem; }
    .footer-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:2rem; margin-bottom:2rem; }
    .footer h3, .footer h4 { margin-bottom:1rem; }
    .footer ul { list-style:none; padding:0; }
    .footer ul li { margin-bottom:0.5rem; }
    .footer ul a { color:#d1d5db; text-decoration:none; transition:0.3s; }
    .footer ul a:hover { color:white; }
    .footer-bottom { border-top:1px solid #374151; padding-top:1rem; text-align:center; font-size:0.9rem; }
  `]
})
export class LandingComponent {
  testimonials = [
    {
      name: 'Alice Johnson',
      role: 'HR Head at BrightTech',
      feedback: '“WorkZen has completely transformed how we manage employees. It saves us hours every week!”',
      photo: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      name: 'Michael Smith',
      role: 'Manager at SoftWorks',
      feedback: '“Attendance and performance tracking are seamless now. Highly recommended for any growing business.”',
      photo: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      name: 'Sophia Williams',
      role: 'CEO of InnovateHub',
      feedback: '“Our HR processes are smoother than ever. WorkZen is intuitive and powerful.”',
      photo: 'https://randomuser.me/api/portraits/women/65.jpg'
    },
    {
      name: 'David Lee',
      role: 'Team Lead at CloudSync',
      feedback: '“The reporting dashboard is excellent. We finally have visibility into attendance and productivity.”',
      photo: 'https://randomuser.me/api/portraits/men/76.jpg'
    },
    {
      name: 'Priya Sharma',
      role: 'HR Specialist at TechCore',
      feedback: '“WorkZen made onboarding and record-keeping so simple. My team loves using it daily.”',
      photo: 'https://randomuser.me/api/portraits/women/68.jpg'
    },
    {
      name: 'James Brown',
      role: 'Operations Manager at NextGen Labs',
      feedback: '“The automation in WorkZen reduced our manual HR work by 60%. Great tool for scaling businesses.”',
      photo: 'https://randomuser.me/api/portraits/men/50.jpg'
    }
  ];

  activeIndex = 0;

  constructor() {
    setInterval(() => {
      this.activeIndex = (this.activeIndex + 1) % this.testimonials.length;
    }, 4000); // auto-slide every 4 seconds
  }
}
