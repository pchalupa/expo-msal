package expo.modules.msal

import com.microsoft.identity.nativeauth.parameters.NativeAuthSignInParameters
import com.microsoft.identity.nativeauth.statemachine.errors.ResendCodeError
import com.microsoft.identity.nativeauth.statemachine.errors.SignInError
import com.microsoft.identity.nativeauth.statemachine.errors.SubmitCodeError
import com.microsoft.identity.nativeauth.statemachine.results.SignInResendCodeResult
import com.microsoft.identity.nativeauth.statemachine.results.SignInResult
import expo.modules.kotlin.sharedobjects.SharedObject
import kotlinx.coroutines.*

class SignInRequest(private val client: MsalClient?) : SharedObject() {
    private var signInState: SignInResult? = null

    fun signInWithEmail(email: String) {
        CoroutineScope(Dispatchers.Main).launch {
            val parameters = NativeAuthSignInParameters(email)
            signInState = client?.application?.signIn(parameters)

            if (signInState is SignInResult.CodeRequired) {
                emit("onSignInCodeRequired")
            } else if (signInState is SignInError) {
                emit("onSignInError")
            }
        }
    }

    fun verifyCode(code: String) {
        CoroutineScope(Dispatchers.Main).launch {
            if (signInState is SignInResult.CodeRequired) {
                val nextState = (signInState as SignInResult.CodeRequired).nextState
                val submitCodeActionResult = nextState.submitCode(code)

                if (submitCodeActionResult is SignInResult.Complete) {
                    val accountState = submitCodeActionResult.resultValue

                    emit("onSignInCompleted")
                    client?.emit(
                        "onAuthStateChanged",
                        mapOf("idToken" to accountState.getIdToken())
                    )
                } else if (submitCodeActionResult is SubmitCodeError) {
                    emit("onValidateCodeError")
                }
            }
        }
    }

    fun resendCode() {
        CoroutineScope(Dispatchers.Main).launch {
            if (signInState is SignInResult.CodeRequired) {
                val codeRequiredState = (signInState as SignInResult.CodeRequired).nextState
                val result = codeRequiredState.resendCode()

                if (result is SignInResendCodeResult.Success) {
                    signInState = SignInResult.CodeRequired(
                        nextState = result.nextState,
                        codeLength = result.codeLength,
                        sentTo = result.sentTo,
                        channel = result.channel
                    )
                } else if (result is ResendCodeError) {
                    emit("onResendCodeError")
                }
            }
        }
    }
}