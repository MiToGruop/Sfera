// Worker OCR: i dati della lingua italiana arrivano da un file locale della pagina, nessuna rete esterna
(function(){var f=self.fetch;self.fetch=function(u,o){if(/ita\.traineddata/.test(String(u))){importScripts('ita-data.js');var s=atob(self.ITA_B64),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);self.ITA_B64=null;return Promise.resolve(new Response(b,{status:200}))}return f.apply(this,arguments)}})();
importScripts('worker.min.js');
