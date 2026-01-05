import { system } from "@minecraft/server";

import { registerSetCommand } from "./commands/set";

// const MAX_X = 64;
// const MAX_Y = 384;
// const MAX_Z = 64;

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {
  registerSetCommand(customCommandRegistry);
});
