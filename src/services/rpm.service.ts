class RPMService {
  private pulseCount = 0;
  private lastPeakTime = 0;
  private rpm = 0;

  detect(amplitude: number) {
    const threshold = 80;

    const now = Date.now();

    if (
      amplitude > threshold &&
      now - this.lastPeakTime > 100
    ) {
      this.pulseCount++;
      this.lastPeakTime = now;
    }
  }


  calculateRPM() {
    const pulses = this.pulseCount;

    // প্রতি মিনিটে Pulse
    this.rpm = pulses * 60;

    // নতুন হিসাবের জন্য reset
    this.pulseCount = 0;

    return this.rpm;
  }


  getRPM() {
    return this.rpm;
  }


  reset() {
    this.pulseCount = 0;
    this.lastPeakTime = 0;
    this.rpm = 0;
  }
}

export default new RPMService();