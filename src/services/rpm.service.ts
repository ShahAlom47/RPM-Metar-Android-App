class RPMService {
  // ==========================================
  // Internal Variables
  // ==========================================

  private pulseCount = 0;
  private lastPeakTime = 0;
  private rpm = 0;

  // Signal Settings
  private threshold = 80;
  private debounceTime = 100;

  // ==========================================
  // Detect Pulse
  // Called every time a new amplitude arrives
  // ==========================================

  detect(amplitude: number) {
    const now = Date.now();

    if (
      amplitude > this.threshold &&
      now - this.lastPeakTime >= this.debounceTime
    ) {
      this.pulseCount++;
      this.lastPeakTime = now;
    }
  }

  // ==========================================
  // Calculate RPM
  // Called every 1 second
  // Formula:
  // RPM = Pulse Count × 60
  // ==========================================

  calculateRPM() {
    this.rpm = this.pulseCount * 60;

    // Prepare for next second
    this.pulseCount = 0;

    return this.rpm;
  }

  // ==========================================
  // Get Current RPM
  // ==========================================

  getRPM() {
    return this.rpm;
  }

  // ==========================================
  // Get Current Pulse Count
  // ==========================================

  getPulseCount() {
    return this.pulseCount;
  }

  // ==========================================
  // Threshold
  // ==========================================

  getThreshold() {
    return this.threshold;
  }

  setThreshold(value: number) {
    this.threshold = value;
  }

  // ==========================================
  // Debounce Time
  // ==========================================

  getDebounce() {
    return this.debounceTime;
  }

  setDebounce(value: number) {
    this.debounceTime = value;
  }

  // ==========================================
  // Reset All Values
  // ==========================================

  reset() {
    this.pulseCount = 0;
    this.lastPeakTime = 0;
    this.rpm = 0;
  }
}

export default new RPMService();