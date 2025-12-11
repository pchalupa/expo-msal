import ExpoModulesCore
import MSAL

final class MsalClient: SharedObject {
    let application: MSALNativeAuthPublicClientApplication?

    init(authorityUrl: URL, clientId: String) {
        do {
            let authority = try MSALCIAMAuthority(url: authorityUrl)
            let config = MSALNativeAuthPublicClientApplicationConfig(
                clientId: clientId,
                authority: authority,
                challengeTypes: [.OOB]
            )

            application = try MSALNativeAuthPublicClientApplication(nativeAuthConfiguration: config)
        } catch {
            application = nil
        }
    }

    func getAccount() -> [String: String?]? {
        let account = application?.getNativeAuthUserAccount()

        if let account {
            return ["idToken": account.idToken]
        }

        return nil
    }

    func getAccessToken(promise: Promise) {
        let account = application?.getNativeAuthUserAccount()
        let parameters = MSALNativeAuthGetAccessTokenParameters()
        let delegate = GetAccessTokenDelegate(promise: promise)

        account?.getAccessToken(parameters: parameters, delegate: delegate)
    }

    func signOut() {
        application?.getNativeAuthUserAccount()?.signOut()
        emit(event: "onAuthStateChanged")
    }
}
