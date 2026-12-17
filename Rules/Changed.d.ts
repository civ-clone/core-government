import Government from '../Government';
import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
/**
 * A player's government set: the one it has now, and the one it had before (`null` for its first). The same government
 * set again is one of these too, so a rule that needs a real change compares the two.
 */
export declare class Changed extends Rule<
  [Player, Government, Government | null],
  void
> {}
export default Changed;
