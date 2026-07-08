scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    Polli_geimer.vy = -100
    if (sprite.isHittingTile(CollisionDirection.Bottom)) {
        salto = 100
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (salto < maxSalto) {
        salto += 1
    }
})
let salto = 0
let maxSalto = 0
let Polli_geimer: Sprite = null
scene.setBackgroundImage(assets.image`Fondo Azul`)
Polli_geimer = sprites.create(assets.image`Polli geimer`, SpriteKind.Player)
let mySprite = sprites.create(assets.image`gueimer charc🏴‍☠️`, SpriteKind.Player)
controller.moveSprite(Polli_geimer, 100, 0)
Polli_geimer.ay = 200
Polli_geimer.setStayInScreen(true)
tiles.setCurrentTilemap(tilemap`nivel2`)
maxSalto = 2
