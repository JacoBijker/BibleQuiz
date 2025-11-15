import { Injectable } from '@angular/core';
import * as confetti from 'canvas-confetti';

@Injectable({
    providedIn: 'root'
})
export class ConfettiService {

    constructor() { }

    fireConfetti(): Promise<void> {
        return confetti.default();
    }

    fireFromLeft(): Promise<void> {
        return confetti.default({
            particleCount: 100,
            angle: 60,
            spread: 70,
            origin: { x: 0 }
        });
    }

    fireFromRight(): Promise<void> {
        return confetti.default({
            particleCount: 100,
            angle: 120,
            spread: 70,
            origin: { x: 1 }
        });
    }

    celebrate(): void {
        // Fire multiple bursts of confetti
        const count = 200;
        const defaults = {
            origin: { y: 0.7 }
        };

        const fire = (particleRatio: number, opts: confetti.Options) => {
            confetti.default({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio)
            });
        };

        fire(0.25, {
            spread: 26,
            startVelocity: 55,
        });
        fire(0.2, {
            spread: 60,
        });
        fire(0.35, {
            spread: 100,
            decay: 0.91,
            scalar: 0.8
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 25,
            decay: 0.92,
            scalar: 1.2
        });
        fire(0.1, {
            spread: 120,
            startVelocity: 45,
        });
    }

    async shootConfettiCannonGold() {
        await this.shootConfettiCannon(['#FFD700', '#FFC000', '#FFDF00', '#F7C101', '#E6BE8A', '#CFB53B']);
    }

    async shootConfettiCannonSilver() {
        await this.shootConfettiCannon(['#C0C0C0', '#D3D3D3', '#A9A9A9', '#E8E8E8', '#B5B5B5', '#ACACAC']);
    }

    async shootConfettiCannonBronze() {
        await this.shootConfettiCannon(['#CD7F32', '#B87333', '#A45729', '#8B4513', '#D2691E', '#C3834D']);
    }

    async shootConfettiCannonAllColors() {
        await this.shootConfettiCannon(['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff']);
    }

    private async shootConfettiCannon(colors: string[]) {
        const end = Date.now() + (3 * 1000);
        let colorIndex = 0;

        (function frame() {
            // Launch confetti from the left and right edges with varied colors
            confetti.default({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: [colors[colorIndex % colors.length], colors[(colorIndex + 1) % colors.length]],
                startVelocity: 45,
                scalar: 1.2
            });
            confetti.default({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: [colors[(colorIndex + 2) % colors.length], colors[(colorIndex + 3) % colors.length]],
                startVelocity: 45,
                scalar: 1.2
            });

            colorIndex += 1;

            // Keep going until time is up
            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
}
