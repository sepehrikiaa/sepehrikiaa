package com.sepehrikia.vpn

import android.service.quicksettings.Tile
import android.service.quicksettings.TileService

class SepehrikiaTileService : TileService() {
    override fun onClick() {
        super.onClick()
        val tile = qsTile ?: return
        val nextActive = tile.state != Tile.STATE_ACTIVE
        tile.state = if (nextActive) Tile.STATE_ACTIVE else Tile.STATE_INACTIVE
        tile.label = if (nextActive) "Sepehrikia: ON" else "Sepehrikia: OFF"
        tile.updateTile()
    }
}
