package expo.modules.msal

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.os.Bundle
import expo.modules.kotlin.exception.Exceptions.IllegalArgument
import expo.modules.kotlin.functions.Coroutine

class ExpoMsalModule : Module() {
    private var msalClient: MsalClient? = null

    override fun definition() = ModuleDefinition {
        Name("ExpoMsal")

        Property("client")
            .get {
                msalClient
            }

        Class(MsalClient::class) {
            Constructor {
                msalClient ?: throw IllegalArgument("MsalClient has not been initialized.")
            }
        }

        Class(SignInRequest::class) {
            Constructor { ->
                SignInRequest(msalClient)
            }

            Function("signInWithEmail") { signInRequest: SignInRequest, email: String ->
                signInRequest.signInWithEmail(email)
            }

            Function("verifyCode") { signInRequest: SignInRequest, code: String ->
                signInRequest.verifyCode(code)
            }

            Function("resendCode") { signInRequest: SignInRequest ->
                signInRequest.resendCode()
            }
        }

        Function("getAccount") {
            msalClient?.getAccount()
        }

        Function("signOut") {
            msalClient?.signOut()
        }

        AsyncFunction("getAccessToken") Coroutine { ->
            return@Coroutine msalClient?.getAccessToken()
        }

        OnCreate {
            val context = appContext.reactContext ?: return@OnCreate
            val appInfo: ApplicationInfo = context.packageManager
                .getApplicationInfo(context.packageName, PackageManager.GET_META_DATA)
            val metaData: Bundle = appInfo.metaData ?: return@OnCreate
            val authorityString = metaData.getString("MSALAuthority") ?: return@OnCreate
            val clientId = metaData.getString("MSALClientId") ?: return@OnCreate

            msalClient = MsalClient(context, authorityString, clientId)

        }
    }
}
