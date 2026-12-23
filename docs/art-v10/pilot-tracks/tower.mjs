// Seven-tier pagoda: inertial overlays for the signed mobile asset d7c2d357431d.
// The roofs, plinth and finial are one rigid assembly. Each bronze chime is a
// child of a real hinge in the asset. Never offset a chime mesh from its pivot.
// t is phase, not elapsed seconds: all motion is seekable, additive and local.
const pairs = [1, 3, 5].map(level =>
  [1, 5].map(side => 'Bell_hinge_L' + level + '-' + side)
);
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
// Compact asymmetric impulse. Lagged groups return to neutral before t = 1.
function arc(t, a, peak, b) {
  return t < peak ? ease((t - a) / (peak - a)) : ease((b - t) / (b - peak));
}

// glTF uses +Y up. Local bell axes are parallel; paired hinges are diametrically
// opposite. Project outward and along-eave impulses onto each hinge's X/Z axes.
// These are local swing angles, not a scale or translation of the bell.
function chimes(bend, sample) {
  for (let floor = 0; floor < 3; ++floor) {
    for (let side = 0; side < 2; ++side) {
      const sign = side ? -1 : 1;
      const [out, along] = sample(floor, side, sign);
      bend(pairs[floor][side], sign * (.932 * out - .363 * along), 0,
        sign * (.363 * out + .932 * along));
    }
  }
}

// Pitch around a seated edge rather than clipping one side of the base.
// The stone's half width in X is .573m; its base plane is already at -.001m.
function seat(kick, yaw, bank, lift = 0) {
  kick(0, .573 * Math.abs(Math.sin(bank)) + lift, 0, yaw, bank);
}

export const tower = {
  'shine-dust': ({t, bend, kick}) => {
    // A bright single sweep. The bottom pair starts, then the middle and crown.
    const wind = arc(t, 0, .16, .35), sweep = arc(t, .16, .425, .91);
    const settle = arc(t, .645, .80, 1);
    seat(kick, -.125 * wind + .44 * sweep - .049 * settle,
      -.022 * wind + .067 * sweep - .012 * settle);
    chimes(bend, (row, side) => {
      const u = t - row * .087 - side * .037;
      return [.105 * arc(u, .08, .31, .59),
        -.42 * arc(u, .055, .255, .475) + .267 * arc(u, .35, .512, .786)];
    });
  },
  'hold-light': ({t, bend, kick}) => {
    // Brace against the incoming side, arrest the bank, then reseat slowly.
    // This pose NEVER certifies the block threshold or grants a charge.
    const brace = ease(t / .247) * (1 - ease((t - .565) / .355));
    const recoil = arc(t, .08, .245, .46), rest = arc(t, .71, .865, 1);
    seat(kick, -.185 * brace + .042 * rest,
      -.06 * brace - .028 * recoil + .012 * rest);
    chimes(bend, (row, side, sign) => {
      const u = t - (2 - row) * .076 - side * .016;
      const stop = arc(u, .057, .214, .426);
      const lock = ease((u - .08) / .15) * (1 - ease((u - .452) / .29));
      return [.136 * lock, sign * (.354 * stop + .101 * lock - .184 * arc(u, .53, .642, .827))];
    });
  },
  'join-glass': ({t, bend, kick}) => {
    // Non-offensive seal: outer floors close toward the centre, then the
    // centre pair folds in and the intact base seats. No lateral attack.
    const rise = arc(t, 0, .382, .806), land = arc(t, .70, .82, 1);
    seat(kick, -.314 * rise + .086 * land, 0, .095 * rise + .012 * land);
    chimes(bend, row => {
      const u = t - (row === 1 ? .141 : 0);
      const close = arc(u, .122, .381, .681), relax = arc(u, .529, .67, .853);
      return [.217 * arc(u, 0, .14, .274) - .144 * close + .098 * relax,
        (row - 1) * .325 * close + .146 * relax];
    });
  },
  'refract': ({t, bend, kick}) => {
    // A two-plane turn, not two game hits: load one facet, release the next
    // across the axis. Top and base swing against the middle as the turn snaps.
    const load = arc(t, 0, .245, .495), flash = arc(t, .286, .536, .865);
    const catchBack = arc(t, .686, .818, 1);
    seat(kick, .376 * load - .533 * flash + .086 * catchBack,
      -.052 * load + .078 * flash - .02 * catchBack);
    chimes(bend, (row, side) => {
      const u = t - .039 * row - .032 * side;
      const first = arc(u, .012, .204, .364), turn = arc(u, .213, .449, .677);
      const check = arc(u, .502, .69, .885);
      return [.162 * turn, (row === 1 ? -1 : 1) * (-.405 * first + .419 * turn - .286 * check)];
    });
  }
};

export const towerMeta = {
  'shine-dust': {label:'照尘', ms:455, story:'下檐先起，中檐和上檐接力，塔身向前扫过一面。'},
  'hold-light': {label:'承光', ms:505, story:'上檐先退，六铃同向抵住来势，底座压稳后才回正。'},
  'join-glass': {label:'合琉', ms:550, story:'塔身垂直提起，顶底两对铃相向回收，中层最后合拢落座。'},
  'refract': {label:'折辉', ms:525, story:'先蓄转，后反转换面；中层铜铃与上下层反向摆动。'}
};
