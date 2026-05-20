import Phaser from "phaser";

export default class BootScene extends Phaser.Scene {

    constructor(){
        super("BootScene")
    }

    preload(){
        console.log("BootScene preload");
    }

    create(){
        console.log("Bootscene creaet");

        this.cameras.main.setBackgroundColor("#48cae4");
    }

    update(){}
}