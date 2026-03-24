import Phaser from 'phaser'
import { Cat } from '../entities/Cat'
import { Floor } from '../entities/Floor'

export class GameScene extends Phaser.Scene {
  private cat?: Cat
  private floor?: Floor

  constructor() {
    super('game')
  }

  create() {
    this.add.text(40, 40, 'Catrakiri', {
      fontFamily: 'sans-serif',
      fontSize: '24px',
      color: '#ffffff'
    })

    this.add.text(40, 80, 'Ninja cat prototype starts here', {
      fontFamily: 'sans-serif',
      fontSize: '16px',
      color: '#cccccc'
    })

    this.cat = new Cat(this, 240, 220)

    this.floor = new Floor(this, 480, 500)

    // Enable collision between cat and floor
    if (this.cat && this.floor) {
      this.physics.add.collider(this.cat, this.floor)
    }
  }

  update() {
    this.cat?.update()
  }
}