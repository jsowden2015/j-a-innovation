import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatGridListModule
  ],
  template: `
    <div class="blood-overlay"></div>
    <mat-toolbar class="navbar">
      <div class="logo">
        <span class="brand-text">ZOMBIES</span>
        <span class="subtitle">SURVIVAL DATABASE</span>
      </div>
      <span class="spacer"></span>
      <nav class="nav-links">
        <button mat-button class="nav-button">MAPS</button>
        <button mat-button class="nav-button">SURVIVORS</button>
        <button mat-button class="nav-button">ARSENAL</button>
        <button mat-button class="nav-button">SECRETS</button>
        <button mat-button class="nav-button">INTEL</button>
      </nav>
    </mat-toolbar>

    <div class="hero-section">
      <div class="hero-content">
        <h1 class="glitch-text">WELCOME TO THE DARKNESS</h1>
        <p class="distorted-text">Your survival guide through the zombie apocalypse</p>
        <button mat-raised-button class="cta-button">ENTER IF YOU DARE</button>
      </div>
    </div>

    <div class="content-container">
      <!-- Quick Links Section -->
      <section class="quick-links">
        <h2 class="section-title">CRITICAL INTEL</h2>
        <mat-grid-list cols="4" rowHeight="150px" gutterSize="20">
          <mat-grid-tile>
            <div class="feature-card maps">
              <div class="card-content">
                <mat-icon>warning</mat-icon>
                <h3>DANGER ZONES</h3>
              </div>
            </div>
          </mat-grid-tile>
          <mat-grid-tile>
            <div class="feature-card characters">
              <div class="card-content">
                <mat-icon>group</mat-icon>
                <h3>SURVIVORS</h3>
              </div>
            </div>
          </mat-grid-tile>
          <mat-grid-tile>
            <div class="feature-card weapons">
              <div class="card-content">
                <mat-icon>local_fire_department</mat-icon>
                <h3>ARSENAL</h3>
              </div>
            </div>
          </mat-grid-tile>
          <mat-grid-tile>
            <div class="feature-card easter-eggs">
              <div class="card-content">
                <mat-icon>psychology</mat-icon>
                <h3>MYSTERIES</h3>
              </div>
            </div>
          </mat-grid-tile>
        </mat-grid-list>
      </section>

      <!-- Latest Updates Section -->
      <section class="updates-section">
        <h2 class="section-title">LATEST TRANSMISSIONS</h2>
        <div class="updates-grid">
          <div class="update-card">
            <div class="card-header">
              <h3>⚠️ NEW OUTBREAK ZONE</h3>
              <span class="date">TRANSMISSION: NOW</span>
            </div>
            <div class="card-body">
              <p>New containment zone discovered. High-level threat detected...</p>
            </div>
            <div class="card-footer">
              <button mat-button class="action-button">VIEW INTEL</button>
            </div>
          </div>

          <div class="update-card">
            <div class="card-header">
              <h3>🔓 SECRET DISCOVERED</h3>
              <span class="date">TRANSMISSION: 2H AGO</span>
            </div>
            <div class="card-body">
              <p>New Easter Egg protocol uncovered in Der Eisendrache...</p>
            </div>
            <div class="card-footer">
              <button mat-button class="action-button">ACCESS FILES</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Content -->
      <section class="featured-section">
        <h2 class="section-title">CRITICAL INFORMATION</h2>
        <div class="featured-grid">
          <div class="intel-card">
            <div class="card-header">
              <h3>HIGH-RISK ZONES</h3>
            </div>
            <div class="card-content">
              <ul class="intel-list">
                <li>Der Riese <span class="status high">HIGH RISK</span></li>
                <li>Kino der Toten <span class="status extreme">EXTREME</span></li>
                <li>Origins <span class="status critical">CRITICAL</span></li>
                <li>Der Eisendrache <span class="status high">HIGH RISK</span></li>
              </ul>
            </div>
          </div>

          <div class="intel-card">
            <div class="card-header">
              <h3>KNOWN SURVIVORS</h3>
            </div>
            <div class="card-content">
              <ul class="intel-list">
                <li>Tank Dempsey <span class="status">ACTIVE</span></li>
                <li>Nikolai Belinski <span class="status">ACTIVE</span></li>
                <li>Takeo Masaki <span class="status">ACTIVE</span></li>
                <li>Edward Richtofen <span class="status warning">UNKNOWN</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #0a0a0a;
      color: #ffffff;
      font-family: 'Special Elite', monospace;
    }

    .blood-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: url('/assets/blood-texture.png');
      opacity: 0.05;
      pointer-events: none;
      z-index: 1;
    }

    .navbar {
      background-color: rgba(0, 0, 0, 0.9);
      border-bottom: 2px solid #ff0000;
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
      padding: 0 20px;
    }

    .logo {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }

    .brand-text {
      font-size: 1.8em;
      font-weight: 600;
      letter-spacing: 4px;
      color: #fff;
      position: relative;
      padding-left: 8px;
      font-family: 'Inter', sans-serif;
      
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 70%;
        background: #ff0000;
      }
    }

    .subtitle {
      font-size: 0.7em;
      color: #999;
      letter-spacing: 3px;
      margin-top: 2px;
      font-family: 'Inter', sans-serif;
      font-weight: 400;
    }

    .nav-links {
      .nav-button {
        margin: 0 10px;
        color: #fff;
        font-family: 'Inter', sans-serif;
        letter-spacing: 1px;
        font-weight: 400;
        font-size: 0.9em;
        position: relative;
        
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: #ff0000;
          transition: width 0.3s ease;
        }
        
        &:hover {
          color: #fff;
          
          &::after {
            width: 100%;
          }
        }
      }
    }

    .spacer {
      flex: 1 1 auto;
    }

    .hero-section {
      height: 100vh;
      background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
        url('/assets/zombies-hero.png');
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: repeating-linear-gradient(
          0deg,
          rgba(0, 0, 0, 0.2),
          rgba(0, 0, 0, 0.2) 1px,
          transparent 1px,
          transparent 2px
        );
        pointer-events: none;
      }
    }

    .hero-content {
      text-align: center;
      z-index: 2;
      
      h1 {
        font-size: 4em;
        margin-bottom: 20px;
        letter-spacing: 5px;
      }

      p {
        font-size: 1.5em;
        margin-bottom: 30px;
        color: #999;
      }

      .cta-button {
        background-color: #ff0000;
        color: white;
        padding: 15px 40px;
        font-size: 1.2em;
        border: none;
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;

        &:hover {
          background-color: #cc0000;
          transform: scale(1.05);
          box-shadow: 0 0 20px #ff0000;
        }

        &::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: rgba(255, 255, 255, 0.1);
          transform: rotate(45deg);
          z-index: 1;
          transition: all 0.3s ease;
        }

        &:hover::before {
          transform: rotate(45deg) translate(50%, 50%);
        }
      }
    }

    .content-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 40px 20px;
      position: relative;
      z-index: 2;
    }

    .section-title {
      font-size: 2.5em;
      margin-bottom: 40px;
      text-align: center;
      color: #ff0000;
      text-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
      letter-spacing: 3px;
    }

    .feature-card {
      width: 100%;
      height: 100%;
      background-color: rgba(20, 20, 20, 0.9);
      border: 1px solid #333;
      transition: all 0.3s ease;
      cursor: pointer;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, transparent, rgba(255, 0, 0, 0.1));
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      &:hover {
        transform: translateY(-5px);
        border-color: #ff0000;
        box-shadow: 0 0 20px rgba(255, 0, 0, 0.3);

        &::before {
          opacity: 1;
        }
      }

      .card-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;

        mat-icon {
          font-size: 2em;
          height: 40px;
          width: 40px;
          margin-bottom: 10px;
          color: #ff0000;
        }

        h3 {
          margin: 0;
          font-size: 1.2em;
          letter-spacing: 2px;
        }
      }
    }

    .update-card {
      background-color: rgba(20, 20, 20, 0.9);
      border: 1px solid #333;
      padding: 20px;
      margin-bottom: 20px;
      transition: all 0.3s ease;

      &:hover {
        border-color: #ff0000;
        box-shadow: 0 0 20px rgba(255, 0, 0, 0.3);
      }

      .card-header {
        margin-bottom: 15px;

        h3 {
          margin: 0;
          color: #ff0000;
        }

        .date {
          font-size: 0.8em;
          color: #666;
        }
      }

      .card-body {
        color: #ccc;
        margin-bottom: 15px;
      }

      .action-button {
        color: #ff0000;
        border: 1px solid #ff0000;
        
        &:hover {
          background-color: rgba(255, 0, 0, 0.1);
        }
      }
    }

    .intel-card {
      background-color: rgba(20, 20, 20, 0.9);
      border: 1px solid #333;
      padding: 20px;

      .card-header {
        margin-bottom: 20px;
        border-bottom: 1px solid #333;
        padding-bottom: 10px;

        h3 {
          margin: 0;
          color: #ff0000;
        }
      }

      .intel-list {
        list-style: none;
        padding: 0;
        margin: 0;

        li {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 0;
          border-bottom: 1px solid #333;
          
          &:last-child {
            border-bottom: none;
          }
        }

        .status {
          font-size: 0.8em;
          padding: 3px 8px;
          border-radius: 3px;
          background-color: #1a1a1a;
          
          &.high {
            color: #ff9900;
          }
          
          &.extreme {
            color: #ff0000;
          }
          
          &.critical {
            color: #ff0000;
            animation: pulse 2s infinite;
          }
          
          &.warning {
            color: #ffff00;
          }
        }
      }
    }

    .updates-grid, .featured-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    @keyframes glitch {
      0% {
        text-shadow: 2px 2px #ff0000, -2px -2px #00ff00;
      }
      25% {
        text-shadow: -2px 2px #ff0000, 2px -2px #00ff00;
      }
      50% {
        text-shadow: 2px -2px #ff0000, -2px 2px #00ff00;
      }
      75% {
        text-shadow: -2px -2px #ff0000, 2px 2px #00ff00;
      }
      100% {
        text-shadow: 2px 2px #ff0000, -2px -2px #00ff00;
      }
    }

    @keyframes pulse {
      0% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
      100% {
        opacity: 1;
      }
    }
  `]
})
export class AppComponent {
  title = 'COD Zombies Wiki';
}
