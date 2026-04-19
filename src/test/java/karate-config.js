function fn() {
  var env = karate.env; // get system property 'karate.env'
  karate.log('karate.env system property was:', env);
  if (!env) {
    env = 'dev';
  }
  var config = {
    
  }
  if (env == 'dev') {
    config.appUrl = "https://conduit-api.bondaracademy.com/api/"
    config.userEmail = "test1@2026.com"
    config.userPassword = "test1@2026"
    // e.g. config.foo = 'bar';
  } else if (env == 'qa') {
    // customize
  }
  var accessToken = karate.callSingle('classpath:helper/CreateToken.feature',config).authToken
  karate.configure('headers', {Authorization: 'Token ' + accessToken})
  return config;
}