import Phaser from 'phaser'

export function registerCatAnimations(anims: Phaser.Animations.AnimationManager) {
  anims.create({
    key: 'Adoni-idle',
    frames: anims.generateFrameNumbers('Adoni', { start: 0, end: 5 }),
    frameRate: 8,
    repeat: -1
  })

  anims.create({
    key: 'Adoni-run',
    frames: anims.generateFrameNumbers('Adoni', { start: 8, end: 14 }),
    frameRate: 8,
    repeat: -1
  })
}