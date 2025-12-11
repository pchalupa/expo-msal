import ExpoModulesCore
import MSAL

final class SignInRequest: SharedObject {
    private var client: MsalClient?
    private var signInState: SignInCodeRequiredState?

    init(client: MsalClient?) {
        self.client = client

        super.init()
    }

    func signInWithEmail(email: String) {
        let parameters = MSALNativeAuthSignInParameters(username: email)

        client?.application?.signIn(parameters: parameters, delegate: self)
    }

    func verifyCode(code: String) {
        if let signInState {
            signInState.submitCode(code: code, delegate: self)
        }
    }

    func resendCode() {
        signInState?.resendCode(delegate: self)
    }
}

extension SignInRequest: SignInStartDelegate {
    func onSignInStartError(error: SignInStartError) {
        emit(event: "onSignInError")
    }

    func onSignInCodeRequired(newState: SignInCodeRequiredState, sentTo _: String, channelTargetType _: MSAL.MSALNativeAuthChannelType, codeLength _: Int) {
        signInState = newState

        emit(event: "onSignInCodeRequired")
    }

    func onSignInCompleted(result: MSAL.MSALNativeAuthUserAccountResult) {
        emit(event: "onSignInCompleted")
        client?.emit(event: "onAuthStateChanged", arguments: ["idToken": result.idToken])
    }
}

extension SignInRequest: SignInVerifyCodeDelegate {
    func onSignInVerifyCodeError(error _: VerifyCodeError, newState _: SignInCodeRequiredState?) {
        emit(event: "onValidateCodeError")
    }
}

extension SignInRequest: SignInResendCodeDelegate {
    func onSignInResendCodeError(error: MSAL.ResendCodeError, newState _: MSAL.SignInCodeRequiredState?) {
        emit(event: "onResendCodeError")
    }
}
