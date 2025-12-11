Pod::Spec.new do |s|
  s.name           = 'ExpoMsal'
  s.version        = '1.0.0'
  s.summary        = 'An Expo module for MSAL'
  s.description    = 'An Expo module that provides authentication using Microsoft Authentication Library (MSAL).'
  s.author         = ''
  s.homepage       = 'https://docs.expo.dev/modules/'
  s.platforms      = {
    :ios => '15.1',
    :tvos => '15.1'
  }
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  # Swift/Objective-C compatibility
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
  }

  s.source_files = "**/*.{h,m,mm,swift,hpp,cpp}"

  s.dependency 'MSAL/native-auth', '~> 2.7.0'
end
