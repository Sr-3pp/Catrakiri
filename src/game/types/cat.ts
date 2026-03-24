export type CatControllerConfig = {
  runSpeed?: number
  jumpVelocity?: number
  idleAnimationKey?: string
  runAnimationKey?: string
}

export type CatConfig = {
  textureKey?: string
  scale?: number
  controller?: CatControllerConfig
}