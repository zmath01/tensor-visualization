/* Mirror the ring so Three.js can draw the chronological window in one call. */
class TrailBuffer {
    constructor(capacity) {
        this.capacity = capacity;
        this.positions = new Float32Array(2 * capacity * 3);
        this.next = 0;
        this.count = 0;
        this.pending = 0;
    }

    get start() {
        return (this.next - this.count + this.capacity) % this.capacity;
    }

    push(x, y, z) {
        const first = this.next * 3;
        const second = first + this.capacity * 3;
        this.positions[first] = this.positions[second] = x;
        this.positions[first + 1] = this.positions[second + 1] = y;
        this.positions[first + 2] = this.positions[second + 2] = z;
        this.next = (this.next + 1) % this.capacity;
        this.count = Math.min(this.count + 1, this.capacity);
        this.pending = Math.min(this.pending + 1, this.capacity);
    }

    flush(geometry, attribute) {
        if (!this.pending) return;
        const first = (this.next - this.pending + this.capacity) % this.capacity;
        const beforeWrap = Math.min(this.pending, this.capacity - first);
        const afterWrap = this.pending - beforeWrap;
        attribute.clearUpdateRanges();
        for (const offset of [0, this.capacity]) {
            attribute.addUpdateRange((offset + first) * 3, beforeWrap * 3);
            if (afterWrap) attribute.addUpdateRange(offset * 3, afterWrap * 3);
        }
        attribute.needsUpdate = true;
        geometry.setDrawRange(this.start, this.count);
        this.pending = 0;
    }
}
if (typeof module === 'object' && module.exports) module.exports = TrailBuffer;
