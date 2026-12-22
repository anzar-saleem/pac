function FindProxyForURL(url, host) {
  host = host.toLowerCase();
  var proxied = [
    // Entra ID (Azure AD)
    "microsoftonline.com",
    "login.microsoft.com",
    "login.windows.net",
    "msauth.net",
    "msftauth.net",
    "autologon.microsoftazuread-sso.com",
    "graph.microsoft.com",
    "enterpriseregistration.windows.net",
    "enterpriseenrollment.windows.net",

  
    "manage.microsoft.com",
    "dm.microsoft.com",
    "screenconnect.com",
    "do.dsp.mp.microsoft.com",
    "dl.delivery.mp.microsoft.com"
  ];
  for (var i = 0; i < proxied.length; i++) {
    if (host === proxied[i] || dnsDomainIs(host, "." + proxied[i])) {
      return "PROXY 127.0.0.1:8080"; // your proxy here
    }
  }
  return "DIRECT";
}
