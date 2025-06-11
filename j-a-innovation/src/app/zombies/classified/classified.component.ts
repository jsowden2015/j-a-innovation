import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-classified',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './classified.component.html',
  styleUrls: ['./classified.component.scss']
})
export class ClassifiedComponent implements OnInit {
  @ViewChild('wikiContent') wikiContent!: ElementRef;
  @ViewChild('overviewText') overviewText!: ElementRef;

  private typingSound: HTMLAudioElement;
  private isTyping = false;
  private fullText = 'CLASSIFIED IS A REMAKE OF THE CLASSIC "FIVE" MAP FROM CALL OF DUTY: BLACK OPS, SET IN THE PENTAGON DURING THE COLD WAR ERA. PLAYERS MUST SURVIVE AGAINST HORDES OF ZOMBIES WHILE UNCOVERING THE SECRETS OF THE FACILITY.';
  displayedText = '';
  
  // Boot sequence states
  isBooting = true;
  bootProgress = 0;
  bootMessages = [
    'INITIALIZING SYSTEM...',
    'LOADING MEMORY...',
    'ESTABLISHING CONNECTION...',
    'ACCESSING PENTAGON DATABASE...',
    'DECRYPTING CLASSIFIED FILES...',
    'SYSTEM READY'
  ];
  currentBootMessage = '';
  showContent = false;

  constructor() {
    this.typingSound = new Audio('/assets/typing-sound.mp3');
    this.typingSound.volume = 0.3;
  }

  ngOnInit() {
    this.startBootSequence();
  }

  private startBootSequence() {
    let messageIndex = 0;
    let charIndex = 0;
    this.isBooting = true;
    this.showContent = false;

    const typeBootMessage = () => {
      if (messageIndex < this.bootMessages.length) {
        if (charIndex < this.bootMessages[messageIndex].length) {
          this.currentBootMessage += this.bootMessages[messageIndex][charIndex];
          charIndex++;
          setTimeout(typeBootMessage, 12);
        } else {
          this.bootProgress = ((messageIndex + 1) / this.bootMessages.length) * 100;
          messageIndex++;
          charIndex = 0;
          this.currentBootMessage = '';
          setTimeout(typeBootMessage, 250);
        }
      } else {
        setTimeout(() => {
          this.isBooting = false;
          this.showContent = true;
          this.startTypingAnimation();
        }, 250);
      }
    };

    typeBootMessage();
  }

  private startTypingAnimation() {
    let index = 0;
    this.isTyping = true;
    this.typingSound.loop = true;
    this.typingSound.play();

    const typeNextChar = () => {
      if (index < this.fullText.length && this.isTyping) {
        this.displayedText += this.fullText[index];
        index++;
        setTimeout(typeNextChar, Math.random() * 20 + 12);
      } else {
        this.isTyping = false;
        this.typingSound.pause();
        this.typingSound.currentTime = 0;
      }
    };

    typeNextChar();
  }

  scrollToSection(sectionId: string, event: Event) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
} 