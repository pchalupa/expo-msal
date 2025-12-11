import Combine
import ExpoModulesCore
import MSAL

public class ExpoMsalModule: Module {
    private var msalClient: MsalClient?

    public func definition() -> ModuleDefinition {
        Name("ExpoMsal")

        Property("client")
            .get {
                self.msalClient
            }

        Class(MsalClient.self) {
            Constructor {
                guard let client = self.msalClient else {
                    throw Exception(name: "Type mismatch", description: "MsalClient has not been initialized")
                }
                
                return client
            }
        }

        Class(SignInRequest.self) {
            Constructor { () -> SignInRequest in
                SignInRequest(client: msalClient)
            }

            Function("signInWithEmail") { (signInRequest: SignInRequest, email: String) in
                signInRequest.signInWithEmail(email: email)
            }

            Function("verifyCode") { (signInRequest: SignInRequest, code: String) in
                signInRequest.verifyCode(code: code)
            }

            Function("resendCode") { (signInRequest: SignInRequest) in
                signInRequest.resendCode()
            }
        }

        Function("getAccount") {
            self.msalClient?.getAccount()
        }

        Function("signOut") {
            msalClient?.signOut()
        }

        AsyncFunction("getAccessToken") { (promise: Promise) in
            self.msalClient?.getAccessToken(promise: promise)
        }

        OnCreate {
            guard let authorityString = Bundle.main.object(forInfoDictionaryKey: "MSALAuthority") as? String,
                  let clientId = Bundle.main.object(forInfoDictionaryKey: "MSALClientId") as? String,
                  let authorityUrl = URL(string: authorityString)
            else {
                return
            }

            self.msalClient = MsalClient(authorityUrl: authorityUrl, clientId: clientId)
        }
    }
}
