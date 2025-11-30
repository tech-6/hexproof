import {DurableObject} from "cloudflare:workers";

class HexproofGameDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
  }

  /**
   * Initialize a new game.
   * @param players Discord user IDs of players with their deck IDs being used in this game.
   */
  async initializeGame(players: { playerId: { deckId: string }[] }[]) {

  }

  async shuffleDeck(playerId: string, deckId: string): Promise<string> {


    return "ShuffleHash"
  }
}

export {HexproofGameDO};
