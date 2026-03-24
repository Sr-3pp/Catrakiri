import Phaser from 'phaser'
import { CatController } from '../controllers/CatController'
import type { CatConfig } from '../types/cat'

export class Cat extends Phaser.Physics.Arcade.Sprite {
  private readonly controller?: CatController

  constructor(scene: Phaser.Scene, x: number, y: number, config: CatConfig = {}) {
    super(scene, x, y, config.textureKey ?? 'Adoni')

    scene.add.existing(this)
    scene.physics.add.existing(this)

    this.setScale(config.scale ?? 4)
    this.play(config.controller?.idleAnimationKey ?? 'Adoni-idle')

    const cursors = scene.input.keyboard?.createCursorKeys()
    this.controller = cursors
      ? new CatController(this, cursors, config.controller)
      : undefined
  }

  update() {
    this.controller?.update()
  }
}