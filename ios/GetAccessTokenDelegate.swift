import ExpoModulesCore
import MSAL

final class GetAccessTokenDelegate: CredentialsDelegate {
    private let promise: Promise

    init(promise: Promise) {
        self.promise = promise
    }

    func onAccessTokenRetrieveCompleted(result: MSALNativeAuthTokenResult) {
        promise.resolve(result.accessToken)
    }

    func onAccessTokenRetrieveError(error: MSAL.RetrieveAccessTokenError) {
        promise.reject(error)
    }
}
