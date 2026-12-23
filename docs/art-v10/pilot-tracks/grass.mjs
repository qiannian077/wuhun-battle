// Blue-grass 99ec223e4365 • additive local rotations in radians.
// The eleven four-link ribbons each have their own roll.  In the front view,
// e.g. +Z opens high_right to the left, but -X opens fold_left to the right.
// Neither Ground, the junction nor the skinned mesh is translated.
const edge = (t, a, b) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};
const arc = (t, a, b, c, d) => edge(t, a, b) - edge(t, c, d);

export const grass = {
  'tangling-seed': ({ t, bend }) => {
    // A paired cradle holds while the crown loads; spring starts at the
    // first flexible section.  Distal sections lag, then curl back slightly.
    const cradle = arc(t, 0, .18, .29, .49);
    const brace=arc(t, .04, .218, .72, .92);
    bend('back_young_1', -0.115*brace, -.10*cradle, 0.005*brace);
    bend('young_inner_1', .09*cradle, .17*cradle, .22*cradle);
    bend('sheath_2', .20*cradle, 0, -.09*cradle);
    for (let i=0; i<4; i++) {
      const s=t-.027*i;
      const draw=arc(s, 0, .145, .155, .29);
      const release=arc(s, .16, .34, .395, .68);
      const rebound=arc(s, .51, .655, .66, .919);
      const flex=.018*draw + .315*release + .035*rebound;
      bend('crown_'+i, (-0.1+.024*i)*release+.047*draw - (i<2 ? .064*release : 0),
           (.015+.052*i)*release, flex*(i===0 ? .54 : 1));
    }
    const arch=arc(t, .135, .25, .60, .80);
    bend('rear_hook_1', .145*arch, -.095*arch, .13*arch);
    bend('fold_left_1', .03*arch, -.075*arch, .11*arch);
    const recoil=arc(t, .28, .46, .5, .84);
    bend('high_right_1', -.065*recoil, .03*recoil, .125*recoil);
  },

  'dew-film': ({ t, bend }) => {
    // Opposed curved ribs: brace low, bell outward and furl the distal
    // edges over the crown. The two inner leaves remain upright.
    const base=arc(t, 0, .21, .61, .96);
    bend('low_right_1', -.115*base, .17*base, .105*base);
    bend('low_left_1', -.095*base, -.19*base, -.055*base);
    const dome=arc(t, .03, .30, .63, 1);
    bend('high_right_0', -.10*dome, .12*dome, .23*dome);
    bend('fold_left_0', -.175*dome, -.13*dome, .13*dome);
    bend('crown_1', -.016*dome, -.03*dome, .04*dome);
    bend('front_hook_2', .13*dome, .08*dome, -.04*dome);
    bend('rear_hook_2', .03*dome, -.04*dome, .015*dome);
    for (let i=1; i<4; i++) {
      const seal=arc(t, .084*i, .265+.062*i, .55+.032*i, .84+.05*i);
      bend('high_right_'+i, .25*seal, -.070*i*seal, -(.09+.132*i)*seal);
      bend('fold_left_'+i, (.225+.132*i)*seal, .052*i*seal, .055*seal);
      bend('outer_left_'+i, .052*seal, .10*seal, -.015*seal);
    }
  },

  'coiling-roots': ({ t, bend }) => {
    // Two low leaf ends fold across one another in different depth planes.
    // Tightening at the hooks follows the sweep; the crown then bows under
    // tension and the two sides unwind in sequence.
    const cinch=arc(t, .15, .415, .55, .91);
    bend('crown_1', -.075*cinch, -.09*cinch, .045*cinch);
    bend('high_right_1', -.175*cinch, .13*cinch, -.09*cinch);
    bend('fold_left_1', -.06*cinch, .10*cinch, -.25*arc(t, .01, .21, .80, .99));
    bend('sheath_2', -.22*cinch, -.16*cinch, .06*cinch);
    for (let i=0; i<4; i++) {
      const a=arc(t, .045*i, .24+.045*i, .53+.043*i, .79+.043*i);
      const b=arc(t, .05+.045*i, .32+.045*i, .59+.043*i, .85+.05*i);
      const w=i===0 ? .63 : 1;
      bend('low_right_'+i, -.11*w*a, -.17*a, -.52*w*a);
      bend('low_left_'+i, .46*w*b, .17*b, -.008*w*b);
      bend('front_hook_'+i, -.02*w*b, -.14*b, .16*w*b);
      bend('rear_hook_'+i, -.28*w*a, .19*a, .014*w*a);
    }
  },

  'vine-pull': ({ t, bend }) => {
    // A single hook unfurls sideways, hooks back at the tip, then hauls
    // across the crown. Neighbouring scapes follow only on withdrawal.
    for (let i=0; i<4; i++) {
      const s=t-.032*i;
      const reach=arc(s, 0, .25, .325, .525);
      const grab=arc(s, .17, .315, .49, .72);
      const haul=arc(s, .36, .55, .59, .90);
      const w=i===0 ? .82 : 1;
      bend('front_hook_'+i,
           -.19*w*reach-.04*haul, -.12*reach+.15*grab,
           -.34*w*reach + (i>1 ? .265 : 0)*grab + .34*w*haul);
    }
    const clear=arc(t, 0, .24, .30, .56);
    bend('low_left_1', -.135*clear, -.22*clear, -.105*clear);
    bend('outer_left_1', -.03*clear, -.04*clear, -.075*clear);
    const ripple=arc(t, .385, .60, .655, 1);
    bend('young_inner_1', .019*ripple, -.16*ripple, .20*ripple);
    bend('young_inner_2', -.11*ripple, -.12*ripple, .18*ripple);
    bend('rear_hook_2', .075*ripple, -.13*ripple, -.295*ripple);
  }
};

export const grassMeta = {
  'tangling-seed':{label:'蔓种',duration:444,ms:444,story:'内叶承托，主叶蓄弯后逐节弹梢，再缓缓收回。'},
  'dew-film':{label:'回露膜',duration:480,ms:480,story:'低叶外撑，两侧高叶向上反卷，拱护中央嫩叶。'},
  'coiling-roots':{label:'绞根',duration:504,ms:504,story:'低叶沿前后两层交卷，钩叶向心收紧，主叶随之俯压。'},
  'vine-pull':{label:'抽枝',duration:422,ms:422,story:'前钩叶单侧甩开，叶尖回扣，横抽收回时带动邻叶。'}
};

