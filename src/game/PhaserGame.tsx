import { useEffect } from "react";
import Phaser from "phaser";

import { gameConfig } from "./config/gameConfig";

export default function PhaserGame() {

    useEffect(() => {

        const game = new Phaser.Game(gameConfig);

        return () => {
            game.destroy(true);
        }
    }, []);

    return (
        <div id="game-container"></div>
    )
}