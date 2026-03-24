import Phaser from 'phaser'
import { registerCatAnimations } from '../animations/registerCatAnimations'

export class BootScene extends Phaser.Scene {
  constructor() {
    super('boot')
  }

  preload() {
    this.load.spritesheet('Adoni', '/src/assets/sprites/Adoni_1.png', {
      frameWidth: 32,
      frameHeight: 32
    })
  }

  create() {
    registerCatAnimations(this.anims)

    this.scene.start('game')
  }
}