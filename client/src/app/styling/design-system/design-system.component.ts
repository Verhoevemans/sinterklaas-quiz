import { Component, ViewEncapsulation, AfterViewInit, OnDestroy, signal } from '@angular/core';
import {
  LucideUser, LucideLock, LucideMail, LucideEye, LucideEyeOff,
  LucideAlertCircle, LucideHash, LucideGamepad2,
  LucideTrophy, LucideUsers, LucideTimer, LucideCheckCircle,
  LucideXCircle, LucideChevronRight, LucideLogOut, LucideSettings,
  LucidePlay, LucideStar,
} from '@lucide/angular';

@Component({
  selector: 'app-design-system',
  templateUrl: './design-system.component.html',
  styleUrl: './design-system.component.scss',
  encapsulation: ViewEncapsulation.None,
  imports: [
    LucideUser, LucideLock, LucideMail, LucideEye, LucideEyeOff,
    LucideAlertCircle, LucideHash, LucideGamepad2,
    LucideTrophy, LucideUsers, LucideTimer, LucideCheckCircle,
    LucideXCircle, LucideChevronRight, LucideLogOut, LucideSettings,
    LucidePlay, LucideStar,
  ],
})
export class DesignSystemComponent implements AfterViewInit, OnDestroy {
  private timerInterval: ReturnType<typeof setInterval> | null = null;
  public showPassword = signal<boolean>(false);

  public ngAfterViewInit(): void {
    this.initTimer();
    this.initToggle();
    this.initMotion();
  }

  public ngOnDestroy(): void {
    if (this.timerInterval !== null) {
      clearInterval(this.timerInterval);
    }
  }

  public togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  private initTimer(): void {
    let timerVal = 14;
    const timerCount = document.getElementById('ds-timer-count');
    const timerFill = document.getElementById('ds-timer-fill');
    if (!timerCount || !timerFill) return;

    this.timerInterval = setInterval(() => {
      timerVal = timerVal <= 0 ? 20 : timerVal - 1;
      timerCount.textContent = String(timerVal);
      timerFill.style.width = `${(timerVal / 20) * 100}%`;
      const urgent = timerVal <= 5;
      timerFill.className = `timer-fill ${urgent ? 'urgent' : 'safe'}`;
      timerCount.classList.toggle('urgent', urgent);
    }, 1000);
  }

  private initToggle(): void {
    const toggleWrap = document.getElementById('ds-toggle-wrap');
    if (toggleWrap) {
      toggleWrap.addEventListener('click', () => toggleWrap.classList.toggle('on'));
    }
  }

  private initMotion(): void {
    const motionCard = document.getElementById('ds-motion-card');
    const motionTitle = document.getElementById('ds-motion-title');
    const replayBtn = document.getElementById('ds-replay-btn');
    if (!motionCard || !motionTitle || !replayBtn) return;

    let pageIndex = 0;
    const pages = ['Pagina A', 'Pagina B', 'Pagina C'];
    motionCard.classList.add('anim-enter-left');

    replayBtn.addEventListener('click', () => {
      motionCard.classList.remove('anim-enter-left', 'anim-exit-right');
      motionCard.classList.add('anim-exit-right');
      setTimeout(() => {
        pageIndex = (pageIndex + 1) % pages.length;
        motionTitle!.textContent = pages[pageIndex];
        motionCard!.classList.remove('anim-exit-right');
        motionCard!.classList.add('anim-enter-left');
      }, 280);
    });
  }
}
