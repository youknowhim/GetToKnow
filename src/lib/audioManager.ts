export const audioManager = {
  audio: null as HTMLAudioElement | null,

  play(vibeId: string) {
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
    }

    this.audio = new Audio(`/audio/${vibeId}.mp3`);
    this.audio.loop = true;
    this.audio.volume = 1.0;

    // Play without requiring an initial click bypass
    this.audio.play().catch(e => {
      console.warn('Audio play failed:', e);
    });
  },

  toggle(): boolean {
    if (!this.audio) return false;
    
    if (this.audio.paused) {
      this.audio.play().catch(e => console.warn(e));
      return true;
    } else {
      this.audio.pause();
      return false;
    }
  },

  isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false;
  }
};
