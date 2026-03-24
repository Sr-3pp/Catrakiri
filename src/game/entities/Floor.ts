import Phaser from 'phaser'
import type { FloorConfig } from '../types/floor'

export class Floor extends Phaser.Physics.Arcade.StaticGroup {
  constructor(scene: Phaser.Scene, x: number, y: number, config: FloorConfig = {}) {
    super(scene.physics.world, scene)

    const width = config.width ?? 960
    const height = config.height ?? 40
    const color = config.color ?? 0x444444

    this.create(x, y, '')
      .setDisplaySize(width, height)
      .refreshBody()

    scene.add.rectangle(x, y, width, height, color)
  }
}