/* Meta Pixel for FundedHunt. Loads only after the visitor accepts cookies. Sends page views and claim clicks only. */
(function(){
  var ID='1173923778821759', on=false, last=0;
  function get(s,k){try{return window[s].getItem(k)}catch(e){return null}}
  /* visitors from paid ads: remember it so popups stay off for this visit */
  var q=new URLSearchParams(location.search);
  window.fhAdVisit=q.get('utm_medium')==='paid'||get('sessionStorage','fh_ad')==='1';
  if(window.fhAdVisit){try{sessionStorage.setItem('fh_ad','1')}catch(e){}}
  window.fhPixelStart=function(){
    if(on) return; on=true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set','autoConfig',false,ID);
    fbq('init',ID);
    fbq('track','PageView');
  };
  window.fhClaim=function(firm){
    var now=Date.now();
    if(!on||now-last<1000) return;
    last=now;
    fbq('trackCustom','ClaimClick',{firm:String(firm||'')});
  };
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-firm],a[rel~="sponsored"],a.hd-link');
    if(!a) return;
    var host=a.hostname.replace(/^www\./,'');
    if(!host||host==='fundedhunt.com'||host===location.hostname) return;
    window.fhClaim(a.getAttribute('data-name')||host);
  },true);
  if(get('localStorage','cookieConsent')==='accepted-ads') window.fhPixelStart();
})();
