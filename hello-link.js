/* The link that welcomes a new restaurant: docktalk.chat/hello/blue-lantern/montauk
   helloLink.to(name,town) makes it (from "/hello/" on), helloLink.from(path) reads it back: {name,town}. The name always comes back exactly as it was typed.
   An address in small letters is read as a name ("page-at-63-main": Page at 63 Main; a single word stays small, "sen"), one with a capital in it stands as written ("KUMISO", "Nick-s").
   -- is a hyphen, + is " & ", -s at the end of a word is 's, ~ any other apostrophe, _ a space where everything is meant small, = in front: letter for letter.
   No page or program keeps a list of these links: whoever has the name and the town has the link. */
(()=>{
const SMALL=/^(?:a|an|and|at|by|for|from|in|of|on|or|the|to)$/, tidy=x=>String(x??'').normalize('NFC').replace(/[\u2018\u2019\u02bc`\u00b4]/g,"'").replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim(), cut=(x,n)=>{ const c=[...x]; return c.length>n?c.slice(0,n-1).join('').trim()+'…':x; };
const titled=x=>x.split(' ').map((w,i,a)=>i&&i<a.length-1&&SMALL.test(w)?w:w.replace(/(^|[-(])(\p{Ll})/gu,(m,b,c)=>b+c.toUpperCase())).join(' ');
function read(part,town){ let s=part; try{ s=decodeURIComponent(part); }catch(e){} if(s[0]==='=') return tidy(s.slice(1)); const as=s.includes('_'), many=/[-+]/.test(s);
  s=s.replace(/--/g,'\u0001').replace(as?/_/g:/-/g,' ').replace(/\u0001/g,'-').replace(/\+/g,' & ').replace(/ s(?= |$)/g,"'s").replace(/~/g,"'"); s=tidy(s); return as||!many&&!town||/\p{Lu}/u.test(s)?s:titled(s); }
const safe=x=>encodeURIComponent(x).replace(/%2B/g,'+').replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase()), slug=(x,gap)=>safe(x.replace(/ & /g,'+').replace(/'s(?= |$)/g,' s').replace(/'/g,'~').replace(/-/g,'--').replace(/ /g,gap));
function write(x,town){ x=tidy(x); if(!x) return ''; for(const p of [slug(x.toLowerCase(),'-'),slug(x,'-'),slug(x,'_')]) if(read(p,town)===x&&!/^\.+$/.test(p)) return p; return '='+safe(x); }
globalThis.helloLink={ to(name,town){ const n=write(cut(tidy(name),60)), t=write(cut(tidy(town),30),true); return '/hello'+(n?'/'+n+(t?'/'+t:/[a-z0-9]$/i.test(n)?'':'/'):''); },
  from(path){ const [n='',t='']=String(path||'').replace(/^\/hello(?=\/|$)/,'').split('/').filter(Boolean); return {name:cut(read(n),60),town:cut(read(t,true),30)}; } };
})();
