// Código generado automáticamente. No editar.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "nivel2":
            case "nivel2":return tiles.createTilemap(hex`0a0008000404040404040404040501010101010101040504010404040404040401040304040404040404040503030401010102040401040404040404040404010404040404040404040106060606060606060606`, img`
. . . . . . . . . . 
2 2 2 2 2 2 2 . . . 
2 . . . . . . . 2 . 
2 . . . . . . . . . 
2 2 2 2 2 2 2 . . 2 
. . . . . . . . 2 . 
. . . . . . . 2 2 . 
2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.builtin.forestTiles0,sprites.builtin.forestTiles3,sprites.builtin.forestTiles4,sprites.dungeon.hazardLava0,sprites.dungeon.chestClosed,sprites.dungeon.purpleOuterWest0], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Código generado automáticamente. No editar.
