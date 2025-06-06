import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <mat-toolbar class="navbar">
      <span class="title">Call of Duty: Zombies</span>
    </mat-toolbar>

    <div class="main-container">
      <button class="scroll-arrow left" (click)="scrollLeft()">
        <mat-icon>chevron_left</mat-icon>
      </button>
      
      <div class="maps-container" #mapsContainer>
        <div class="map-section ix">
          <div class="map-title">IX</div>
          <div class="map-content">
            <div class="content-header">
              <p>Battle through a gladiatorial arena in ancient Rome...</p>
            </div>
          </div>
        </div>

        <div class="map-section voyage">
          <div class="map-title">Voyage of Despair</div>
          <div class="map-content">
            <div class="content-header">
              <p>Survive the doomed maiden voyage of the Titanic...</p>
            </div>
          </div>
        </div>

        <div class="map-section classified">
          <div class="map-title">Classified</div>
          <div class="map-content">
            <div class="content-header">
              <p>Infiltrate the Pentagon's darkest secrets...</p>
            </div>
          </div>
        </div>

        <div class="map-section blood">
          <div class="map-title">Blood of the Dead</div>
          <div class="map-content">
            <div class="content-header">
              <p>Return to Alcatraz with a dark new purpose...</p>
            </div>
          </div>
        </div>

        <div class="map-section dead-of-night">
          <div class="map-title">Dead of the Night</div>
          <div class="map-content">
            <div class="content-header">
              <p>Uncover the mysteries of a supernatural mansion...</p>
            </div>
          </div>
        </div>

        <div class="map-section ancient-evil">
          <div class="map-title">Ancient Evil</div>
          <div class="map-content">
            <div class="content-header">
              <p>Explore the depths of Delphi's ancient ruins...</p>
            </div>
          </div>
        </div>

        <div class="map-section alpha-omega">
          <div class="map-title">Alpha Omega</div>
          <div class="map-content">
            <div class="content-header">
              <p>Face the consequences of dimensional fractures...</p>
            </div>
          </div>
        </div>

        <div class="map-section tag">
          <div class="map-title">Tag Der Toten</div>
          <div class="map-content">
            <div class="content-header">
              <p>Conclude the Aether story in the frozen Pacific...</p>
            </div>
          </div>
        </div>
      </div>

      <button class="scroll-arrow right" (click)="scrollRight()">
        <mat-icon>chevron_right</mat-icon>
      </button>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      background-color: #000;
      overflow: hidden;
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
        url('/assets/zombie-chronicles.png');
      background-size: cover;
      background-position: center 25%;
      background-repeat: no-repeat;
      background-attachment: fixed;

      @media (min-width: 2560px) {
        background-size: 120% auto;
        background-position: center 30%;
      }

      @media (min-width: 3840px) {
        background-size: 130% auto;
        background-position: center 28%;
      }
    }

    .navbar {
      background-color: rgb(0, 0, 0);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 16px;
      height: 45px;
    }

    .title {
      font-family: 'Cinzel', serif;
      font-size: 1.1rem;
      letter-spacing: 3px;
      color: white;
      text-transform: uppercase;
      font-weight: 700;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }

    .toolbar-actions {
      display: flex;
      gap: 8px;
      height: 25px;
    }

    .main-container {
      height: calc(100vh - 45px);
      margin-top: 45px;
      position: relative;
      display: flex;
      align-items: flex-start;
    }

    .maps-container {
      display: flex;
      height: calc(100vh - 45px);
      overflow-x: auto;
      overflow-y: hidden;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;

      /* Hide scrollbar for Chrome, Safari and Opera */
      &::-webkit-scrollbar {
        display: none;
      }

      /* Hide scrollbar for IE, Edge and Firefox */
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    .map-section {
      position: relative;
      display: flex;
      align-items: flex-start;
      height: 100%;
      min-width: 25vw;
      transition: all 0.3s ease;
      scroll-snap-align: start;

              &.ancient-evil, &.voyage, &.blood, &.ix, &.dead-of-night, &.classified, &.alpha-omega, &.tag {
          transform-origin: top;
          padding: 0;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;

          &:hover {
            .map-title {
              color: #dd3333;
              text-shadow: 0 0 15px rgba(255, 61, 61, 0.7),
                          0 0 25px rgba(255, 61, 61, 0.5),
                          2px 2px 2px rgba(0, 0, 0, 0.8);
              transform: scale(1.02);
            }
          }

                  .map-title {
          font-family: 'Cinzel', serif;
          font-size: 2.5rem;
          color: #cc2222;
          padding: 0;
          letter-spacing: 4px;
          position: relative;
          z-index: 3;
          background-color: rgb(0, 0, 0);
          width: 100%;
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          line-height: 90px;
          text-shadow: 2px 2px 2px rgba(0, 0, 0, 0.8);
          font-weight: 700;
          text-transform: uppercase;
          transition: all 0.3s ease;

          transition: all 0.3s ease;
        }

                  .map-content {
          position: absolute;
          top: 90px;
          left: 0;
          width: 100%;
          height: calc(100% - 90px);
          opacity: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: translateY(-20px);
          transition: all 0.3s ease;
          z-index: 3;

          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(
              rgba(0, 0, 0, 0.5),
              rgba(0, 0, 0, 0.3)
            );
            z-index: -1;
          }

                      .content-header {
            position: relative;
            z-index: 2;
            padding: 1rem 2rem 2rem 2rem;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            background: linear-gradient(
              to bottom,
              rgba(0, 0, 0, 0.95) 0%,
              rgba(0, 0, 0, 0.8) 40%,
              rgba(0, 0, 0, 0.6) 60%,
              rgba(0, 0, 0, 0.3) 80%,
              transparent 100%
            );
            width: 100%;
            min-height: 200px;

            p {
              font-size: 1.4rem;
              margin-bottom: 1.5rem;
              opacity: 0.9;
              line-height: 1.6;
              color: white;
              font-weight: 300;
              max-width: 600px;
            }


          }
        }

        &:hover {
          .map-content {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.2s;
            pointer-events: auto;
          }
        }
      }

      &.ancient-evil .map-content {
        background-image: url('/assets/ancient-evil.png');
      }

      &.voyage .map-content {
        background-image: url('/assets/voyage.png');
      }

      &.blood .map-content {
        background-image: url('/assets/blood-of-the-dead.png');
      }

      &.ix .map-content {
        background-image: url('/assets/ix.png');
      }

      &.dead-of-night .map-content {
        background-image: url('/assets/dead-of-the-night.png');
      }

      &.classified .map-content {
        background-image: url('/assets/classified.png');
      }

      &.alpha-omega .map-content {
        background-image: url('/assets/alpha-omega.png');
      }

      &.tag .map-content {
        background-image: url('/assets/tag-der-toten.png');
      }
    }

    .map-content {
      position: relative;
      z-index: 2;
      color: white;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
      transition: all 0.3s ease;

      h2 {
        font-family: 'Cinzel', serif;
        font-size: 2.5rem;
        margin-bottom: 1rem;
        letter-spacing: 3px;
        font-weight: 700;
      }

      p {
        font-size: 1rem;
        margin-bottom: 2rem;
        opacity: 0.9;
        line-height: 1.6;
      }

      .explore-button {
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: white;
        padding: 12px 24px;
        font-size: 0.9rem;
        letter-spacing: 2px;
        transition: all 0.3s ease;
        width: fit-content;

        &:hover {
          background: rgba(255, 255, 255, 0.25);
          border-color: rgba(255, 255, 255, 0.5);
          transform: translateY(-2px);
        }
      }
    }

    .navigation-dots {
      display: none;
    }

    .scroll-arrow {
      position: fixed;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(0, 0, 0, 0.5);
      color: white;
      border: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      backdrop-filter: blur(4px);
      z-index: 1000;

      &.left {
        left: 1rem;
      }

      &.right {
        right: 1rem;
      }

      &:hover {
        background: rgba(255, 255, 255, 0.25);
      }

      mat-icon {
        font-size: 24px;
        width: 24px;
        height: 24px;
      }
    }

    @media (max-width: 1200px) {
      .map-section {
        min-width: 50vw;
      }
    }

    @media (max-width: 768px) {
      .map-section {
        min-width: 100vw;
      }

      .map-content {
        h2 {
          font-size: 2rem;
        }

        p {
          font-size: 0.9rem;
        }
      }
    }
  `]
})
export class AppComponent implements AfterViewInit {
  title = 'COD Zombies Wiki';
  @ViewChild('mapsContainer') mapsContainer!: ElementRef;

  ngAfterViewInit() {
    const container = this.mapsContainer.nativeElement;
    
    // Handle mouse wheel scrolling
    container.addEventListener('wheel', (e: WheelEvent) => {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }, { passive: false });
  }

  scrollLeft() {
    const container = this.mapsContainer.nativeElement;
    container.scrollLeft -= window.innerWidth / 2;
  }

  scrollRight() {
    const container = this.mapsContainer.nativeElement;
    container.scrollLeft += window.innerWidth / 2;
  }
}
