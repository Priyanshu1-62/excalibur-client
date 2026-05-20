import Phaser from "phaser";

import BootScene from "../scenes/BootScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,

    width: 1280,
    height: 720,

    parent: "game-container",

    backgroundColor: "#1d1d1d",

    physics: {
        default: "arcade",
        arcade: {
            debug: false,
        },
    },

    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
    },

    scene: [BootScene,]
}