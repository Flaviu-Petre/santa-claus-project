/**
 * ============================================================================
 * AudioController – Modul de gestionare audio (Membru 2)
 * ============================================================================
 * Responsabilități:
 *  1. Gestionarea centralizată a pieselor audio (.mp3) pentru toate cele 3 scene.
 *  2. Oprirea automată a melodiei anterioare (pause + currentTime = 0) înainte
 *     de pornirea noii melodii, prevenind suprapunerea pieselor.
 *  3. Control complet din interfața Bootstrap 5: Play/Pause, Stop, Mute, Volum.
 *  4. Gestionare elegantă a lipsei fișierelor .mp3: afișează un mesaj clar și
 *     oferă un semnal sonor festiv de test (Web Audio API) până la adăugarea
 *     fișierelor reale .mp3 în folderul assets/audio/.
 */

class ChristmasAudioController {
  constructor(playlist) {
    this.playlist = playlist;
    this.audioElements = {};
    this.currentTrackId = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.7;

    // Fallback Web Audio API (folosit exclusiv dacă fișierul .mp3 lipsește)
    this.fallbackCtx = null;
    this.fallbackTimer = null;
    this.isFallbackActive = false;

    this._initAudioObjects();
    this._cacheDomElements();
    this._bindUiEvents();
  }

  /**
   * Inițializează câte un obiect HTML5 Audio pentru fiecare piesă din playlist.
   */
  _initAudioObjects() {
    Object.entries(this.playlist).forEach(([trackId, trackInfo]) => {
      const audio = new Audio();
      audio.src = trackInfo.src;
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = this.volume;

      audio.addEventListener('ended', () => {
        if (!audio.loop && this.currentTrackId === trackId) {
          this.isPlaying = false;
          this._updateUi();
        }
      });

      this.audioElements[trackId] = audio;
    });
  }

  _cacheDomElements() {
    this.ui = {
      indicator: document.getElementById('audio-indicator'),
      status: document.getElementById('audio-status'),
      substatus: document.getElementById('audio-substatus'),
      toggleBtn: document.getElementById('btn-audio-toggle'),
      stopBtn: document.getElementById('btn-audio-stop'),
      muteBtn: document.getElementById('btn-audio-mute'),
      volumeSlider: document.getElementById('audio-volume'),
      volumeValue: document.getElementById('audio-volume-value')
    };
  }

  _bindUiEvents() {
    if (this.ui.toggleBtn) {
      this.ui.toggleBtn.addEventListener('click', () => this.togglePlayPause());
    }

    if (this.ui.stopBtn) {
      this.ui.stopBtn.addEventListener('click', () => this.stopAll());
    }

    if (this.ui.muteBtn) {
      this.ui.muteBtn.addEventListener('click', () => this.toggleMute());
    }

    if (this.ui.volumeSlider) {
      this.ui.volumeSlider.addEventListener('input', (event) => {
        const percent = Number(event.target.value);
        this.setVolume(percent / 100);
      });
    }
  }

  /**
   * Oprește automat toate piesele audio active și resetează poziția la 0.
   * Aceasta este metoda cheie care garantează că nu se suprapun două melodii.
   */
  stopAll() {
    Object.values(this.audioElements).forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });

    this._stopFallbackChime();

    this.isPlaying = false;
    this.isFallbackActive = false;
    this.currentTrackId = null;

    this._updateUi(
      'Redarea a fost oprită.',
      'Apasă unul dintre cele 3 butoane pentru a porni o melodie.'
    );
  }

  /**
   * Oprește melodia anterioară și pornește piesa asociată parametrului trackId.
   * @param {string} trackId - Cheia piesei ('track1', 'track2', 'track3')
   */
  async playTrack(trackId) {
    const trackInfo = this.playlist[trackId];
    const targetAudio = this.audioElements[trackId];

    if (!trackInfo || !targetAudio) {
      console.warn(`[AudioController] Piesa necunoscută: ${trackId}`);
      return;
    }

    // 1. Oprirea automată a melodiei anterioare
    Object.entries(this.audioElements).forEach(([id, audio]) => {
      audio.pause();
      audio.currentTime = 0;
      if (id !== trackId) {
        audio.muted = this.isMuted;
      }
    });
    this._stopFallbackChime();

    // 2. Pregătirea și pornirea noii melodii
    this.currentTrackId = trackId;
    targetAudio.volume = this.volume;
    targetAudio.muted = this.isMuted;

    try {
      await targetAudio.play();
      this.isPlaying = true;
      this.isFallbackActive = false;

      this._updateUi(
        `Redare activă: ${trackInfo.title}`,
        `Fișier: ${trackInfo.src} (${trackInfo.member})`
      );
    } catch (error) {
      // Redarea a fost întreruptă de o altă acțiune (altă scenă, Stop, Pauză):
      // nu este un fișier lipsă, deci nu pornim semnalul de test peste melodia nouă.
      if (error.name === 'AbortError' || this.currentTrackId !== trackId) return;

      // Dacă fișierul .mp3 nu a fost încă adăugat în assets/audio/
      console.info(
        `[AudioController] Nu s-a putut încărca ${trackInfo.src}. Se activează modul de test audio.`,
        error
      );

      this.isPlaying = true;
      this.isFallbackActive = true;
      this._startFallbackChime(trackInfo.fallbackNotes);

      this._updateUi(
        `Mod test audio: ${trackInfo.title}`,
        `Adaugă fișierul ${trackInfo.src} pentru melodia reală (.mp3).`
      );
    }
  }

  /**
   * Comută între Pauză și Continuare pentru piesa curentă.
   */
  async togglePlayPause() {
    if (!this.currentTrackId) return;

    const trackInfo = this.playlist[this.currentTrackId];
    const currentAudio = this.audioElements[this.currentTrackId];

    if (this.isPlaying) {
      if (this.isFallbackActive) {
        this._stopFallbackChime();
      } else {
        currentAudio.pause();
      }
      this.isPlaying = false;
      this._updateUi(
        `Pauză: ${trackInfo.title}`,
        'Apasă Play pentru a relua melodia.'
      );
    } else {
      if (this.isFallbackActive) {
        this._startFallbackChime(trackInfo.fallbackNotes);
        this.isPlaying = true;
        this._updateUi(
          `Mod test audio: ${trackInfo.title}`,
          `Adaugă fișierul ${trackInfo.src} pentru melodia reală (.mp3).`
        );
      } else {
        try {
          await currentAudio.play();
          this.isPlaying = true;
          this._updateUi(
            `Redare activă: ${trackInfo.title}`,
            `Fișier: ${trackInfo.src} (${trackInfo.member})`
          );
        } catch (err) {
          console.warn('[AudioController] Eroare la reluarea piesei:', err);
        }
      }
    }
  }

  /**
   * Setează volumul global (0.0 – 1.0) pe toate obiectele Audio.
   */
  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    Object.values(this.audioElements).forEach((audio) => {
      audio.volume = this.volume;
    });

    if (this.volume === 0 && !this.isMuted) {
      this.isMuted = true;
    } else if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }

    Object.values(this.audioElements).forEach((audio) => {
      audio.muted = this.isMuted;
    });

    this._updateVolumeUi();
  }

  /**
   * Activează sau dezactivează modul Mute.
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    Object.values(this.audioElements).forEach((audio) => {
      audio.muted = this.isMuted;
    });
    this._updateVolumeUi();
  }

  /**
   * Actualizează elementele UI din panoul de control audio Bootstrap 5.
   */
  _updateUi(statusText, substatusText) {
    if (statusText && this.ui.status) {
      this.ui.status.textContent = statusText;
    }
    if (substatusText && this.ui.substatus) {
      this.ui.substatus.textContent = substatusText;
    }

    if (this.ui.indicator) {
      this.ui.indicator.classList.toggle('is-playing', this.isPlaying);
    }

    if (this.ui.toggleBtn) {
      this.ui.toggleBtn.disabled = !this.currentTrackId;
      this.ui.toggleBtn.innerHTML = this.isPlaying
        ? '<i class="bi bi-pause-fill me-1"></i><span>Pauză</span>'
        : '<i class="bi bi-play-fill me-1"></i><span>Play</span>';
    }

    if (this.ui.stopBtn) {
      this.ui.stopBtn.disabled = !this.currentTrackId;
    }

    this._updateVolumeUi();
  }

  _updateVolumeUi() {
    if (this.ui.volumeValue) {
      this.ui.volumeValue.textContent = `${Math.round(this.volume * 100)}%`;
    }

    if (this.ui.muteBtn) {
      const iconClass =
        this.isMuted || this.volume === 0
          ? 'bi-volume-mute-fill'
          : this.volume < 0.5
          ? 'bi-volume-down-fill'
          : 'bi-volume-up-fill';

      this.ui.muteBtn.innerHTML = `<i class="bi ${iconClass}"></i>`;
    }
  }

  /**
   * Generează o scurtă melodie festivă sintetizată (Web Audio API) doar atunci
   * când fișierul .mp3 lipsește, pentru a putea testa imediat comutarea audio.
   */
  _startFallbackChime(notes = [523.25, 659.25, 783.99, 659.25]) {
    this._stopFallbackChime();

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.fallbackCtx) {
      this.fallbackCtx = new AudioCtx();
    }
    if (this.fallbackCtx.state === 'suspended') {
      this.fallbackCtx.resume();
    }

    let step = 0;
    const playStep = () => {
      if (!this.isPlaying || !this.isFallbackActive) return;

      const freq = notes[step % notes.length];
      step += 1;

      if (!this.isMuted && this.volume > 0) {
        const osc = this.fallbackCtx.createOscillator();
        const gain = this.fallbackCtx.createGain();
        const now = this.fallbackCtx.currentTime;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        const peakGain = 0.08 * this.volume;
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(Math.max(peakGain, 0.001), now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.fallbackCtx.destination);

        osc.start(now);
        osc.stop(now + 0.36);
      }
    };

    playStep();
    this.fallbackTimer = window.setInterval(playStep, 420);
  }

  _stopFallbackChime() {
    if (this.fallbackTimer) {
      window.clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
  }
}

// Configurația playlist-ului proiectului (folosită de toți cei 3 membri)
const PLAYLIST_CONFIG = {
  track1: {
    title: 'Melodia 1 – Moș Crăciun și Bradul',
    src: 'assets/audio/track1.mp3',
    member: 'Membru 1',
    // Note de test (O Tannenbaum – motiv scurt)
    fallbackNotes: [392.0, 523.25, 523.25, 523.25, 587.33, 659.25, 659.25, 659.25]
  },
  track2: {
    title: 'Melodia 2 – All I Want For Christmas Is You (Moș Crăciun cu Renii)',
    src: 'assets/audio/track2.mp3',
    member: 'Membru 2',
    // Note de test (Jingle Bells – motiv scurt)
    fallbackNotes: [659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25]
  },
  track3: {
    title: 'Melodia 3 – Ninsoare și Ornamente',
    src: 'assets/audio/track3.mp3',
    member: 'Membru 3',
    // Note de test (We Wish You a Merry Christmas – motiv scurt)
    fallbackNotes: [392.0, 523.25, 523.25, 587.33, 523.25, 493.88, 440.0, 440.0]
  }
};

// Instanța globală accesibilă tuturor scripturilor din proiect
window.AudioController = null;

document.addEventListener('DOMContentLoaded', () => {
  window.AudioController = new ChristmasAudioController(PLAYLIST_CONFIG);
});
