package com.sepehrikia.vpn

import android.content.Intent
import android.net.VpnService
import android.os.ParcelFileDescriptor

class SepehrikiaVpnService : VpnService() {
    private var tunnelInterface: ParcelFileDescriptor? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_DISCONNECT) {
            stopTunnel()
            return START_NOT_STICKY
        }
        startTunnel()
        return START_STICKY
    }

    private fun startTunnel() {
        val builder = Builder()
            .setSession("Sepehrikia VPN")
            .setMtu(1420)
            .addAddress("10.14.0.2", 32)
            .addRoute("0.0.0.0", 0)
            .addDnsServer("1.1.1.1")

        tunnelInterface = builder.establish()
    }

    private fun stopTunnel() {
        tunnelInterface?.close()
        tunnelInterface = null
        stopSelf()
    }

    override fun onDestroy() {
        stopTunnel()
        super.onDestroy()
    }

    companion object {
        const val ACTION_DISCONNECT = "com.sepehrikia.vpn.DISCONNECT"
    }
}
