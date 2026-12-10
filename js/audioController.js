/**
 * AudioController – Audio management module
 */

class ChristmasAudioController {
  constructor(playlist) {
    this.playlist = playlist;
    this.audioElements = {};
    this.currentTrackId = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = 0.7;

    this.fallbackCtx = null;
    this.fallbackTimer = null;
    this.isFallbackActive = false;

    this._initAudioObjects();
    this._cacheDomElements();
    this._bindUiEvents();
  }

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
      'Playback stopped.',
      'Press one of the 3 buttons to start a track.'
    );
  }

  async playTrack(trackId) {
    const trackInfo = this.playlist[trackId];
    const targetAudio = this.audioElements[trackId];

    if (!trackInfo || !targetAudio) {
      console.warn(`[AudioController] Unknown track: ${trackId}`);
      return;
    }

    Object.entries(this.audioElements).forEach(([id, audio]) => {
      audio.pause();
      audio.currentTime = 0;
      if (id !== trackId) {
        audio.muted = this.isMuted;
      }
    });
    this._stopFallbackChime();

    this.currentTrackId = trackId;
    targetAudio.volume = this.volume;
    targetAudio.muted = this.isMuted;

    try {
      await targetAudio.play();
      this.isPlaying = true;
      this.isFallbackActive = false;

      this._updateUi(
        `Now playing: ${trackInfo.title}`,
        `File: ${trackInfo.src} (${trackInfo.member})`
      );
    } catch (error) {
      if (error.name === 'AbortError' || this.currentTrackId !== trackId) return;

      console.info(
        `[AudioController] Could not load ${trackInfo.src}. Switching to audio test mode.`,
        error
      );

      this.isPlaying = true;
      this.isFallbackActive = true;
      this._startFallbackChime(trackInfo.fallbackNotes);

      this._updateUi(
        `Audio test mode: ${trackInfo.title}`,
        `Add ${trackInfo.src} to hear the real track (.mp3).`
      );
    }
  }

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
        `Paused: ${trackInfo.title}`,
        'Press Play to resume the track.'
      );
    } else {
      if (this.isFallbackActive) {
        this._startFallbackChime(trackInfo.fallbackNotes);
        this.isPlaying = true;
        this._updateUi(
          `Audio test mode: ${trackInfo.title}`,
          `Add ${trackInfo.src} to hear the real track (.mp3).`
        );
      } else {
        try {
          await currentAudio.play();
          this.isPlaying = true;
          this._updateUi(
            `Now playing: ${trackInfo.title}`,
            `File: ${trackInfo.src} (${trackInfo.member})`
          );
        } catch (err) {
          console.warn('[AudioController] Error resuming the track:', err);
        }
      }
    }
  }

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

  toggleMute() {
    this.isMuted = !this.isMuted;
    Object.values(this.audioElements).forEach((audio) => {
      audio.muted = this.isMuted;
    });
    this._updateVolumeUi();
  }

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
        ? '<i class="bi bi-pause-fill me-1"></i><span>Pause</span>'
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

const PLAYLIST_CONFIG = {
  track1: {
    title: 'Track 1 – Santa Claus and the Tree',
    src: 'assets/audio/track1.mp3',
    member: 'Member 1',
    fallbackNotes: [392.0, 523.25, 523.25, 523.25, 587.33, 659.25, 659.25, 659.25]
  },
  track2: {
    title: 'Track 2 – All I Want For Christmas Is You (Santa Claus and the Reindeer)',
    src: 'assets/audio/track2.mp3',
    member: 'Member 2',
    fallbackNotes: [659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25]
  },
  track3: {
    title: 'Track 3 – Snowfall and Ornaments',
    src: 'assets/audio/track3.mp3',
    member: 'Member 3',
    fallbackNotes: [392.0, 523.25, 523.25, 587.33, 523.25, 493.88, 440.0, 440.0]
  }
};

window.AudioController = null;

document.addEventListener('DOMContentLoaded', () => {
  window.AudioController = new ChristmasAudioController(PLAYLIST_CONFIG);
});
