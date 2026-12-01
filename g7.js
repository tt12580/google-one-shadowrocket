var s = ($response && $response.body) || "";
$done({
  body: s.split("com.google.one.30tb.m").join("com.google.GoogleMobile.30tb.m")  
});
