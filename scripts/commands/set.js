import {
  CustomCommandParamType,
  CommandPermissionLevel,
  CustomCommandRegistry,
  CustomCommandStatus,
} from "@minecraft/server";

/**
 * Represents a set command
 * @param {CustomCommandRegistry} registry
 */
export function registerSetCommand(registry) {
  registry.registerCommand(
    {
      name: "largerstructure:set",
      description: "Set one of the corners of the structure you would like to save.",
      permissionLevel: CommandPermissionLevel.Any,
      cheatsRequired: true,
      mandatoryParameters: [
        {
          name: "largerstructure:corner",
          type: CustomCommandParamType.Integer,
          description: "Can either be 1 or 2 depending on what corner you are trying to set.",
        },
      ],
    },
    (origin, corner) => {
      if (!origin.sourceEntity) {
        return {
          status: CustomCommandStatus.Failure,
        };
      }

      const player = origin.sourceEntity;
      const playerLocation = {
        x: Math.floor(player.location.x),
        y: Math.floor(player.location.y),
        z: Math.floor(player.location.z),
      };

      if (corner === 1) {
        player.setDynamicProperty("largerstructure:corner1", playerLocation);

        return {
          status: CustomCommandStatus.Success,
          message: `Setting corner 1 with values of X: ${playerLocation.x}, Y: ${playerLocation.y}, Z: ${playerLocation.z}.`,
        };
      } else if (corner === 2) {
        player.setDynamicProperty("largerstructure:corner2", playerLocation);

        return {
          status: CustomCommandStatus.Success,
          message: `Setting corner 2 with values of X: ${playerLocation.x}, Y: ${playerLocation.y}, Z: ${playerLocation.z}.`,
        };
      }

      return {
        status: CustomCommandStatus.Failure,
        message: "Can only be 1 or 2 for the corner.",
      };
    }
  );
}
