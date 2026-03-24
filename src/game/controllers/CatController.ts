import Phaser from 'phaser'
import type { CatControllerConfig } from '../types/cat'

export class CatController {
  private readonly cat: Phaser.Physics.Arcade.Sprite
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys
  private readonly runSpeed: number
  private readonly jumpVelocity: number
  private readonly idleAnimationKey: string
  private readonly runAnimationKey: string

  constructor(
    cat: Phaser.Physics.Arcade.Sprite,
    cursors: Phaser.Types.Input.Keyboard.CursorKeys,
    config: CatControllerConfig = {}
  ) {
    this.cat = cat
    this.cursors = cursors
    this.runSpeed = config.runSpeed ?? 150
    this.jumpVelocity = config.jumpVelocity ?? 420
    this.idleAnimationKey = config.idleAnimationKey ?? 'Adoni-idle'
    this.runAnimationKey = config.runAnimationKey ?? 'Adoni-run'
  }

  update() {
    if (Phaser.Input.Keyboard.JustDown(this.cursors.up) && this.isGrounded()) {
      this.cat.setVelocityY(-this.jumpVelocity)
    }

    if (this.cursors.left?.isDown) {
      this.cat.setVelocityX(-this.runSpeed)
      this.cat.setFlipX(true)
      this.cat.play(this.runAnimationKey, true)
      return
    }

    if (this.cursors.right?.isDown) {
      this.cat.setVelocityX(this.runSpeed)
      this.cat.setFlipX(false)
      this.cat.play(this.runAnimationKey, true)
      return
    }

    this.cat.setVelocityX(0)
    this.cat.play(this.idleAnimationKey, true)
  }

  private isGrounded() {
    const body = this.cat.body

    if (!(body instanceof Phaser.Physics.Arcade.Body)) {
      return false
    }

    return body.blocked.down || body.touching.down
  }
}