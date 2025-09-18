import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="navbar">
      <div class="nav-logo">WorkZen EMS</div>
      <ul class="nav-links">
        <li><a routerLink="/signin">Sign In</a></li>
        <li><a routerLink="/signup">Sign Up</a></li>
      </ul>
    </nav>

    <header class="hero">
      <h1>Employee Management System</h1>
      <p>Streamline employee records, attendance and performance tracking with WorkZen.</p>
    </header>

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

    <footer class="footer">
      <p>© 2025 WorkZen • Employee Management System</p>
    </footer>
  `,
  styles: [`
    .navbar {
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:1rem 2rem;
      background:#4f46e5;
      color:white;
    }
    .nav-links {
      list-style:none;
      display:flex;
      gap:1rem;
    }
    .nav-links a {
      color:white;
      text-decoration:none;
      font-weight:500;
    }
    .nav-links a:hover { text-decoration:underline; }

    .hero {
      text-align:center;
      padding:4rem 2rem;
      background:#f3f4f6;
    }
    .hero h1 { font-size:2.5rem; margin-bottom:1rem; }
    .hero p  { font-size:1.2rem; color:#555; }

    .features {
      padding:3rem 2rem;
      text-align:center;
    }
    .feature-grid {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
      gap:1.5rem;
      margin-top:2rem;
    }
    .feature-card {
      background:white;
      padding:1.5rem;
      border-radius:8px;
      box-shadow:0 2px 8px rgba(0,0,0,0.1);
    }

    .dummy-data {
      padding:3rem 2rem;
    }
    .dummy-data table {
      width:100%;
      border-collapse:collapse;
      margin-top:1rem;
    }
    .dummy-data th, .dummy-data td {
      border:1px solid #ddd;
      padding:0.75rem;
      text-align:left;
    }
    .dummy-data th {
      background:#4f46e5;
      color:white;
    }

    .footer {
      text-align:center;
      padding:1.5rem;
      background:#1f2937;
      color:white;
      margin-top:3rem;
    }
  `]
})
export class LandingComponent {}
