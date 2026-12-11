/* मेहमान का नाम + सदस्य संख्या को छोटे लिंक में बदलता है
   (हिंदी अक्षर = 1 बाइट, ताकि WhatsApp लिंक लंबा न बने) */
var Naam = {
  enc: function (name, n) {
    var b = [];
    for (var ch of name + (n ? '|' + n : '')) {
      var c = ch.codePointAt(0);
      if (c < 128) b.push(c);
      else if (c >= 0x900 && c <= 0x97f) b.push(128 + c - 0x900);
    }
    return btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  dec: function (s) {
    try {
      var r = atob(s.replace(/-/g, '+').replace(/_/g, '/')), o = '';
      for (var i = 0; i < r.length && i < 90; i++) {
        var c = r.charCodeAt(i);
        o += String.fromCharCode(c < 128 ? c : c - 128 + 0x900);
      }
      var p = o.split('|');
      return { name: p[0].trim().slice(0, 60), n: /^\d{1,3}$/.test(p[1] || '') ? p[1] : '' };
    } catch (e) {
      return { name: '', n: '' };
    }
  }
};
