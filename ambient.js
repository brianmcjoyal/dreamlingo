// Ambient sound generator using Web Audio API — no external files needed
class AmbientEngine {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.nodes = [];
        this.currentSound = null;
        this.isPlaying = false;
    }

    init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.4;
        this.masterGain.connect(this.ctx.destination);
    }

    setVolume(v) {
        if (this.masterGain) {
            this.masterGain.gain.setTargetAtTime(v, this.ctx.currentTime, 0.3);
        }
    }

    stop() {
        this.nodes.forEach(n => {
            try { n.stop(); } catch(e) {}
            try { n.disconnect(); } catch(e) {}
        });
        this.nodes = [];
        this.isPlaying = false;
        this.currentSound = null;
    }

    play(soundId) {
        this.init();
        this.stop();
        if (soundId === 'silence') return;

        this.currentSound = soundId;
        this.isPlaying = true;

        switch (soundId) {
            case 'rain': this._createRain(); break;
            case 'ocean': this._createOcean(); break;
            case 'forest': this._createForest(); break;
            case 'whitenoise': this._createWhiteNoise(); break;
            case 'lullaby': this._createLullaby(); break;
        }
    }

    _createNoiseBuffer(seconds = 4) {
        const size = this.ctx.sampleRate * seconds;
        const buffer = this.ctx.createBuffer(1, size, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < size; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        return buffer;
    }

    _createRain() {
        // Filtered noise to simulate rain
        const noise = this.ctx.createBufferSource();
        noise.buffer = this._createNoiseBuffer(4);
        noise.loop = true;

        // Bandpass filter for rain character
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 4000;
        bp.Q.value = 0.5;

        // Highpass to remove rumble
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 800;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.6;

        noise.connect(bp);
        bp.connect(hp);
        hp.connect(gain);
        gain.connect(this.masterGain);
        noise.start();
        this.nodes.push(noise);

        // Occasional heavier drops — lower-frequency bursts
        const noise2 = this.ctx.createBufferSource();
        noise2.buffer = this._createNoiseBuffer(4);
        noise2.loop = true;

        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 2000;

        const gain2 = this.ctx.createGain();
        gain2.gain.value = 0.15;

        noise2.connect(lp);
        lp.connect(gain2);
        gain2.connect(this.masterGain);
        noise2.start();
        this.nodes.push(noise2);
    }

    _createOcean() {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this._createNoiseBuffer(6);
        noise.loop = true;

        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 600;

        // LFO to modulate volume like waves
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.08; // slow wave rhythm

        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.3;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.5;

        lfo.connect(lfoGain);
        lfoGain.connect(gain.gain);

        noise.connect(lp);
        lp.connect(gain);
        gain.connect(this.masterGain);

        noise.start();
        lfo.start();
        this.nodes.push(noise, lfo);

        // Subtle high-freq wash (foam)
        const foam = this.ctx.createBufferSource();
        foam.buffer = this._createNoiseBuffer(4);
        foam.loop = true;

        const foamBp = this.ctx.createBiquadFilter();
        foamBp.type = 'bandpass';
        foamBp.frequency.value = 3000;
        foamBp.Q.value = 0.3;

        const foamGain = this.ctx.createGain();
        foamGain.gain.value = 0.08;

        const lfo2 = this.ctx.createOscillator();
        lfo2.type = 'sine';
        lfo2.frequency.value = 0.12;

        const lfo2Gain = this.ctx.createGain();
        lfo2Gain.gain.value = 0.06;

        lfo2.connect(lfo2Gain);
        lfo2Gain.connect(foamGain.gain);

        foam.connect(foamBp);
        foamBp.connect(foamGain);
        foamGain.connect(this.masterGain);

        foam.start();
        lfo2.start();
        this.nodes.push(foam, lfo2);
    }

    _createForest() {
        // Soft wind base
        const noise = this.ctx.createBufferSource();
        noise.buffer = this._createNoiseBuffer(4);
        noise.loop = true;

        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 400;
        bp.Q.value = 0.4;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.2;

        // Gentle wind modulation
        const lfo = this.ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.value = 0.15;

        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = 0.1;

        lfo.connect(lfoGain);
        lfoGain.connect(gain.gain);

        noise.connect(bp);
        bp.connect(gain);
        gain.connect(this.masterGain);

        noise.start();
        lfo.start();
        this.nodes.push(noise, lfo);

        // Cricket-like chirps
        this._addCrickets();
    }

    _addCrickets() {
        const chirp = () => {
            if (!this.isPlaying || this.currentSound !== 'forest') return;

            const osc = this.ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = 4000 + Math.random() * 1500;

            const gain = this.ctx.createGain();
            const now = this.ctx.currentTime;
            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.03, now + 0.01);
            gain.gain.linearRampToValueAtTime(0, now + 0.06);

            osc.connect(gain);
            gain.connect(this.masterGain);
            osc.start(now);
            osc.stop(now + 0.06);

            // Random intervals
            setTimeout(chirp, 200 + Math.random() * 2000);
        };

        setTimeout(chirp, 500);
    }

    _createWhiteNoise() {
        const noise = this.ctx.createBufferSource();
        noise.buffer = this._createNoiseBuffer(4);
        noise.loop = true;

        // Gentle low-pass to take off the harshness
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 8000;

        const gain = this.ctx.createGain();
        gain.gain.value = 0.35;

        noise.connect(lp);
        lp.connect(gain);
        gain.connect(this.masterGain);
        noise.start();
        this.nodes.push(noise);
    }

    _createLullaby() {
        // Simple gentle pentatonic melody using sine waves
        const notes = [
            // C major pentatonic in octave 4-5, gentle lullaby pattern
            261.63, 293.66, 329.63, 392.00, 440.00,  // C D E G A
            392.00, 329.63, 293.66, 261.63, 293.66,
            329.63, 392.00, 329.63, 293.66, 261.63,
            196.00, 220.00, 261.63, 293.66, 261.63,
        ];

        const noteDuration = 1.2;
        const totalDuration = notes.length * noteDuration;

        const playMelody = () => {
            if (!this.isPlaying || this.currentSound !== 'lullaby') return;

            notes.forEach((freq, i) => {
                const osc = this.ctx.createOscillator();
                osc.type = 'sine';
                osc.frequency.value = freq;

                const gain = this.ctx.createGain();
                const start = this.ctx.currentTime + i * noteDuration;
                gain.gain.setValueAtTime(0, start);
                gain.gain.linearRampToValueAtTime(0.12, start + 0.15);
                gain.gain.setValueAtTime(0.12, start + noteDuration * 0.6);
                gain.gain.linearRampToValueAtTime(0, start + noteDuration);

                osc.connect(gain);
                gain.connect(this.masterGain);
                osc.start(start);
                osc.stop(start + noteDuration);
            });

            // Loop the melody
            setTimeout(playMelody, totalDuration * 1000 + 2000);
        };

        playMelody();

        // Soft pad underneath
        const pad = this.ctx.createOscillator();
        pad.type = 'sine';
        pad.frequency.value = 130.81; // C3

        const padGain = this.ctx.createGain();
        padGain.gain.value = 0.06;

        // Gentle vibrato
        const vibrato = this.ctx.createOscillator();
        vibrato.type = 'sine';
        vibrato.frequency.value = 0.3;

        const vibratoGain = this.ctx.createGain();
        vibratoGain.gain.value = 2;

        vibrato.connect(vibratoGain);
        vibratoGain.connect(pad.frequency);

        pad.connect(padGain);
        padGain.connect(this.masterGain);

        pad.start();
        vibrato.start();
        this.nodes.push(pad, vibrato);
    }

    // Dip ambient volume temporarily so speech cuts through
    duckVolume(targetLevel = 0.15) {
        if (!this.masterGain || !this.ctx) return;
        this._savedVolume = this.masterGain.gain.value;
        this.masterGain.gain.setTargetAtTime(
            this._savedVolume * targetLevel,
            this.ctx.currentTime,
            0.15 // fast duck
        );
    }

    // Restore ambient volume after speech
    restoreVolume() {
        if (!this.masterGain || !this.ctx || this._savedVolume == null) return;
        this.masterGain.gain.setTargetAtTime(
            this._savedVolume,
            this.ctx.currentTime,
            0.4 // gentle fade back up
        );
    }

    // Gradually reduce volume for wind-down
    fadeOut(durationSec = 60) {
        if (this.masterGain) {
            this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + durationSec);
        }
    }
}

const ambientEngine = new AmbientEngine();
