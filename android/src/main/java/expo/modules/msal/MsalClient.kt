package expo.modules.msal

import android.content.Context
import com.microsoft.identity.client.PublicClientApplication
import com.microsoft.identity.nativeauth.INativeAuthPublicClientApplication
import com.microsoft.identity.nativeauth.NativeAuthPublicClientApplicationParameters
import com.microsoft.identity.nativeauth.parameters.NativeAuthGetAccessTokenParameters
import com.microsoft.identity.nativeauth.statemachine.results.GetAccountResult
import com.microsoft.identity.nativeauth.statemachine.results.GetAccessTokenResult
import expo.modules.kotlin.sharedobjects.SharedObject
import kotlinx.coroutines.*

class MsalClient(
    private val context: Context,
    val authorityUrl: String,
    val clientId: String,
) : SharedObject() {
    var application: INativeAuthPublicClientApplication

    init {
        val parameters = NativeAuthPublicClientApplicationParameters(
            clientId, authorityUrl,
            listOf("oob")
        )

        application =
            PublicClientApplication.createNativeAuthPublicClientApplication(context, parameters)
    }

    fun getAccount(): Map<String, String?>? {
        return runBlocking {
            when (val accountResult = application.getCurrentAccount()) {
                is GetAccountResult.AccountFound -> {
                    return@runBlocking mapOf(
                        "idToken" to accountResult.resultValue.getIdToken()
                    )
                }

                else -> {
                    return@runBlocking null
                }
            }
        }
    }

    suspend fun getAccessToken(): String? {
        when (val accountsResult = application.getCurrentAccount()) {
            is GetAccountResult.AccountFound -> {
                val account = accountsResult.resultValue
                val parameters = NativeAuthGetAccessTokenParameters()
                when (val result = account.getAccessToken(parameters)) {
                    is GetAccessTokenResult.Complete -> {
                        return result.resultValue.accessToken
                    }

                    else -> {
                        return null
                    }
                }
            }

            else -> {
                return null
            }
        }
    }

    fun signOut() {
        CoroutineScope(Dispatchers.Main).launch {
            when (val accountResult = application.getCurrentAccount()) {
                is GetAccountResult.AccountFound -> {
                    accountResult.resultValue.signOut()
                    emit("onAuthStateChanged")
                }
            }
        }
    }
}