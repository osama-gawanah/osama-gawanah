// Preserve visibility through idle events and small smooth-scroll reversals.
export function createNavigationVisibility(initialPosition = 0) {
  let previous = Math.max(0, initialPosition);
  let direction = 0;
  let distance = 0;
  let away = false;

  return (position: number) => {
    const y = Math.max(0, position);
    const delta = y - previous;
    previous = y;
    if (y <= 64) {
      direction = 0;
      distance = 0;
      return (away = false);
    }
    if (delta === 0) return away;

    const nextDirection = Math.sign(delta);
    distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta);
    direction = nextDirection;
    if (direction > 0 && y > 100 && distance >= 12) away = true;
    else if (direction < 0 && distance >= 24) away = false;
    return away;
  };
}
