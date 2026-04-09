import { Component } from '@angular/core';
import { EmailRewriterComponent } from './components/email-rewriter/email-rewriter.component';
import { EmailHistoryComponent } from './components/email-history/email-history.component';
import { ToastComponent } from './components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmailRewriterComponent, EmailHistoryComponent, ToastComponent],
  template: `
    <div class="container">
      <div class="card">
        <div class="header-section">
          <div class="header-icon">
            <svg
              class="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              ></path>
            </svg>
          </div>
          <h1 class="main-heading">
            <span class="gradient-text">AI Email Rewriter</span>
          </h1>
          <p class="subtitle">
            Transform your emails into powerful lead generation tools with AI
          </p>
          <div class="header-decoration">
            <div class="decoration-line"></div>
            <div class="decoration-dot"></div>
            <div class="decoration-line"></div>
          </div>
        </div>
        <app-email-rewriter></app-email-rewriter>
        <app-email-history></app-email-history>
      </div>
      <app-toast></app-toast>
    </div>
  `,
  styles: [
    `
      .header-section {
        text-align: center;
        margin-bottom: 3rem;
        padding-bottom: 2rem;
      }

      .header-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 80px;
        height: 80px;
        margin: 0 auto 1.5rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        color: white;
        animation: float 3s ease-in-out infinite;
      }

      @keyframes float {
        0%,
        100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
      }

      .main-heading {
        margin: 0 0 1rem 0;
        font-size: 3rem;
        font-weight: 800;
        letter-spacing: -0.02em;
      }

      .gradient-text {
        background: linear-gradient(
          135deg,
          #667eea 0%,
          #764ba2 50%,
          #f093fb 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        display: inline-block;
        background-size: 200% auto;
        animation: gradient-shift 3s ease infinite;
      }

      @keyframes gradient-shift {
        0%,
        100% {
          background-position: 0% center;
        }
        50% {
          background-position: 100% center;
        }
      }

      .subtitle {
        font-size: 1.25rem;
        color: #64748b;
        margin-bottom: 1.5rem;
        font-weight: 400;
      }

      .header-decoration {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.75rem;
        margin-top: 1.5rem;
      }

      .decoration-line {
        width: 60px;
        height: 3px;
        background: linear-gradient(90deg, transparent, #667eea, transparent);
        border-radius: 2px;
      }

      .decoration-dot {
        width: 8px;
        height: 8px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
      }

      @media (max-width: 768px) {
        .main-heading {
          font-size: 2rem;
        }

        .subtitle {
          font-size: 1rem;
        }

        .header-icon {
          width: 60px;
          height: 60px;
        }
      }
    `,
  ],
})
export class AppComponent {
  title = 'AI Email Rewriter';
}
